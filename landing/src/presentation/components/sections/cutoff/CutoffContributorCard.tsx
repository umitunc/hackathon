import { CheckCircle2 } from 'lucide-react';
import type { ContributorActivityItem } from '@domain/entities/CutoffMonitor';
import { Badge } from '@presentation/components/common/Badge';
import type { CutoffMonitorCopy } from '@presentation/utils/cutoffMonitorCopy';

interface CutoffContributorCardProps {
  readonly copy: CutoffMonitorCopy;
  readonly webhookVerified: boolean;
  readonly contributors: readonly ContributorActivityItem[];
}

export function CutoffContributorCard({
  copy,
  webhookVerified,
  contributors,
}: CutoffContributorCardProps) {
  return (
    <div className="glass-card co-panel">
      <div className="co-panel-head">
        <h3>{copy.contributorsTitle}</h3>
        {webhookVerified && (
          <Badge tone="emerald">
            <CheckCircle2 size={13} aria-hidden="true" />
            {copy.webhookVerified}
          </Badge>
        )}
      </div>

      <ul className="co-contrib-list">
        {contributors.map((item) => (
          <li key={item.name} className="co-contrib-row">
            <div className="co-contrib-user">
              <span
                className={`co-avatar co-avatar--${item.tone}`}
                aria-hidden="true"
              >
                {item.initials}
              </span>
              <span className="co-contrib-name">{item.name}</span>
            </div>
            <div className="co-bar-track" aria-hidden="true">
              <div
                className={`co-bar-fill co-bar-fill--${item.tone}`}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
            <span className="co-contrib-pct">{item.percentage}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
