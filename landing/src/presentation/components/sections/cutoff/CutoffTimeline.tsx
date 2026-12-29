import { X } from 'lucide-react';
import type {
  EvaluatedCommitRecord,
  LockedReleaseSnapshot,
} from '@domain/entities/CutoffMonitor';
import type { CutoffMonitorCopy } from '@presentation/utils/cutoffMonitorCopy';

interface CutoffTimelineProps {
  readonly copy: CutoffMonitorCopy;
  readonly defaultBranch: string;
  readonly windowStartIso: string;
  readonly endsAtIso: string;
  readonly windowEndIso: string;
  readonly cutoffPositionPct: number;
  readonly lockedRelease: LockedReleaseSnapshot | null;
  readonly commits: readonly EvaluatedCommitRecord[];
}

function formatUtcClock(iso: string): string {
  return iso.slice(11, 19);
}

function formatUtcShort(iso: string): string {
  return iso.slice(11, 16);
}

export function CutoffTimeline({
  copy,
  defaultBranch,
  windowStartIso,
  endsAtIso,
  windowEndIso,
  cutoffPositionPct,
  lockedRelease,
  commits,
}: CutoffTimelineProps) {
  const validCommits = commits.filter((c) => c.validity === 'valid');
  const invalidCommits = commits.filter((c) => c.validity === 'invalid');

  const firstValidPct = validCommits[0]?.timelinePositionPct ?? 10;
  const lastValidPct =
    validCommits[validCommits.length - 1]?.timelinePositionPct ?? cutoffPositionPct;
  const lastInvalidPct =
    invalidCommits[invalidCommits.length - 1]?.timelinePositionPct ?? cutoffPositionPct;

  const midBeforeCutoffMs =
    (Date.parse(windowStartIso) + Date.parse(endsAtIso)) / 2;
  const midAfterCutoffMs =
    (Date.parse(endsAtIso) + Date.parse(windowEndIso)) / 2;

  return (
    <div className="glass-card co-timeline-card">
      <div className="co-timeline-head">
        <h3>{copy.timelineTitle}</h3>
        <p>
          {copy.timelineMetaPrefix} <code>{defaultBranch}</code> · {copy.timelineMetaSuffix}
        </p>
      </div>

      <div className="co-timeline-canvas">
        <div
          className="co-cutoff-zone"
          style={{ left: `${cutoffPositionPct}%` }}
          aria-hidden="true"
        />

        <div
          className="co-cutoff-pill"
          style={{ left: `${cutoffPositionPct}%` }}
        >
          {copy.hardCutoffLabel} ({formatUtcClock(endsAtIso)})
        </div>

        <div
          className="co-cutoff-line"
          style={{ left: `${cutoffPositionPct}%` }}
          aria-hidden="true"
        />

        <div
          className="co-track co-track--valid"
          style={{
            left: `${firstValidPct}%`,
            width: `${Math.max(lastValidPct - firstValidPct, 0)}%`,
          }}
          aria-hidden="true"
        />

        {invalidCommits.length > 0 && (
          <>
            <div
              className="co-track co-track--invalid"
              style={{
                left: `${cutoffPositionPct}%`,
                width: `${Math.max(lastInvalidPct - cutoffPositionPct, 0)}%`,
              }}
              aria-hidden="true"
            />
            <div
              className="co-marker-callout co-marker-callout--invalid"
              style={{
                left: `${(cutoffPositionPct + 100) / 2}%`,
              }}
            >
              {copy.invalidPostDeadlineShort}
            </div>
          </>
        )}

        {commits.map((commit) => {
          const isValid = commit.validity === 'valid';
          const isLockedTag =
            isValid &&
            lockedRelease !== null &&
            commit.sha === lockedRelease.sha;

          return (
            <div
              key={commit.id}
              className={`co-node ${
                isValid ? 'co-node--valid' : 'co-node--invalid'
              } ${isLockedTag ? 'co-node--release' : ''}`}
              style={{ left: `${commit.timelinePositionPct}%` }}
              title={`${formatUtcClock(commit.pushedAtIso)} · ${commit.shortSha} · ${commit.message}`}
              aria-label={`${commit.shortSha} ${commit.message}`}
            >
              {isLockedTag && lockedRelease && (
                <span className="co-marker-callout co-marker-callout--valid">
                  {lockedRelease.label} {copy.validReleaseSuffix}
                </span>
              )}
              {isValid ? (
                <span className="co-node-dot" />
              ) : (
                <X size={14} strokeWidth={2.8} aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      <div className="co-axis">
        <span style={{ left: '0%', transform: 'none' }}>
          {formatUtcShort(windowStartIso)}
        </span>
        <span style={{ left: `${cutoffPositionPct / 2}%` }}>
          {formatUtcShort(new Date(midBeforeCutoffMs).toISOString())}
        </span>
        <span
          className="co-axis-cutoff"
          style={{ left: `${cutoffPositionPct}%` }}
        >
          {formatUtcClock(endsAtIso)}
        </span>
        <span style={{ left: `${(cutoffPositionPct + 100) / 2}%` }}>
          {formatUtcShort(new Date(midAfterCutoffMs).toISOString())}
        </span>
        <span style={{ right: '0%', left: 'auto', transform: 'none' }}>
          {formatUtcShort(windowEndIso)}
        </span>
      </div>
    </div>
  );
}
