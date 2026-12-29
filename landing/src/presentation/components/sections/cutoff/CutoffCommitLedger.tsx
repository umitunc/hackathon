import { Lock } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type {
  CutoffCommitFilter,
  EvaluatedCommitRecord,
} from '@domain/entities/CutoffMonitor';
import { Badge } from '@presentation/components/common/Badge';
import type { CutoffMonitorCopy } from '@presentation/utils/cutoffMonitorCopy';

interface CutoffCommitLedgerProps {
  readonly copy: CutoffMonitorCopy;
  readonly filter: CutoffCommitFilter;
  readonly commits: readonly EvaluatedCommitRecord[];
  readonly validCount: number;
  readonly invalidCount: number;
  readonly onChangeFilter: (filter: CutoffCommitFilter) => void;
}

function formatUtcClock(iso: string): string {
  return iso.slice(11, 19);
}

export function CutoffCommitLedger({
  copy,
  filter,
  commits,
  validCount,
  invalidCount,
  onChangeFilter,
}: CutoffCommitLedgerProps) {
  const filters: readonly { id: CutoffCommitFilter; label: string; count: number }[] = [
    { id: 'all', label: copy.filterAll, count: validCount + invalidCount },
    { id: 'valid', label: copy.filterValid, count: validCount },
    { id: 'invalid', label: copy.filterInvalid, count: invalidCount },
  ];

  return (
    <div className="glass-card co-panel">
      <div className="co-panel-head">
        <h3>{copy.ledgerTitle}</h3>
        <div className="co-filter-pills" role="tablist" aria-label={copy.ledgerTitle}>
          {filters.map((item) => (
            <Button
              key={item.id}
              role="tab"
              aria-selected={filter === item.id}
              variant={filter === item.id ? 'filled' : 'glass'}
              size="sm"
              pill
              onClick={() => onChangeFilter(item.id)}
            >
              {item.label} ({item.count})
            </Button>
          ))}
        </div>
      </div>

      {commits.length === 0 ? (
        <p className="co-empty">{copy.emptyLedger}</p>
      ) : (
        <ul className="co-ledger-list">
          {commits.map((commit) => {
            const isValid = commit.validity === 'valid';
            const isBackdated = commit.invalidReason === 'post_deadline_push';

            return (
              <li
                key={commit.id}
                className={`co-ledger-row ${isValid ? '' : 'co-ledger-row--invalid'}`}
              >
                <span className="co-ledger-indicator" aria-hidden="true">
                  {isValid ? (
                    <span className="co-status-dot" />
                  ) : (
                    <Lock size={13} />
                  )}
                </span>
                <span className="co-ledger-time">
                  {formatUtcClock(commit.pushedAtIso)}
                </span>
                <span className="co-ledger-msg" title={isBackdated ? copy.backdatedHint : commit.message}>
                  {commit.message}
                  {isBackdated && (
                    <span className="co-backdated-tag">{copy.backdatedHint}</span>
                  )}
                </span>
                <code className="co-ledger-sha">{commit.shortSha}</code>
                <Badge tone={isValid ? 'emerald' : 'rose'}>
                  {isValid ? copy.validBadge : copy.invalidBadge}
                </Badge>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
