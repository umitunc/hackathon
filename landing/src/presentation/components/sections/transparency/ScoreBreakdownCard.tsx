import { Trophy } from 'lucide-react';
import type {
  RankedSubmission,
  RubricWeightColumn,
} from '@domain/entities/TransparencyPortal';
import type { TransparencyPortalCopy } from '@presentation/utils/transparencyPortalCopy';

interface ScoreBreakdownCardProps {
  readonly copy: TransparencyPortalCopy;
  readonly columns: readonly RubricWeightColumn[];
  readonly submissions: readonly RankedSubmission[];
}

export function ScoreBreakdownCard({
  copy,
  columns,
  submissions,
}: ScoreBreakdownCardProps) {
  return (
    <div className="glass-card tp-panel">
      <div className="tp-panel-head">
        <h3>{copy.leaderboardTitle}</h3>
        <p>{copy.leaderboardSubtitle}</p>
      </div>

      <div className="tp-table-wrap">
        <table className="tp-table">
          <thead>
            <tr>
              <th>{copy.colTeam}</th>
              {columns.map((col) => (
                <th key={col.id} className="tp-col-num">
                  {col.shortLabel}
                  <span className="tp-col-weight">{col.weight}%</span>
                </th>
              ))}
              <th className="tp-col-num">{copy.colTotal}</th>
              <th>{copy.colHash}</th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((sub) => (
              <tr
                key={sub.id}
                className={sub.rank === 1 ? 'tp-row-winner' : ''}
              >
                <td className="tp-team-cell">
                  {sub.rank === 1 && (
                    <Trophy size={14} className="tp-trophy" aria-hidden="true" />
                  )}
                  <span className="tp-rank">#{sub.rank}</span>
                  <strong>{sub.teamName}</strong>
                </td>
                {columns.map((col) => (
                  <td key={col.id} className="tp-col-num">
                    {sub.scores[col.id] ?? 0}
                  </td>
                ))}
                <td className="tp-col-num tp-total-cell">
                  {sub.totalScore.toFixed(1)} {copy.pointsUnit}
                </td>
                <td>
                  <span className="tp-hash-pill">
                    sha:{sub.shortSha} · {sub.releaseTag}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="tp-dist-block">
        <h4>{copy.weightDistTitle}</h4>
        <div className="tp-dist-legend">
          {columns.map((col) => (
            <span
              key={col.id}
              className={`tp-dist-chip tp-dist-chip--${col.accent}`}
            >
              {col.shortLabel}: {col.weight}%
            </span>
          ))}
        </div>
        <div className="tp-dist-bar" aria-label={copy.weightDistTitle}>
          {columns.map((col) => (
            <span
              key={col.id}
              className={`tp-dist-seg tp-dist-seg--${col.accent}`}
              style={{ width: `${col.weight}%` }}
              title={`${col.label}: ${col.weight}%`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
