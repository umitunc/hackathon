import { Hexagon, Lock } from 'lucide-react';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { CertificateVerifyCard } from '@presentation/components/sections/transparency/CertificateVerifyCard';
import { JuryScoringPanel } from '@presentation/components/sections/transparency/JuryScoringPanel';
import { ScoreBreakdownCard } from '@presentation/components/sections/transparency/ScoreBreakdownCard';
import type { UseTransparencyPortalResult } from '@presentation/hooks/useTransparencyPortal';
import type { TransparencyPortalCopy } from '@presentation/utils/transparencyPortalCopy';

interface TransparencyPortalSectionProps {
  readonly copy: TransparencyPortalCopy;
  readonly portal: UseTransparencyPortalResult;
}

export function TransparencyPortalSection({
  copy,
  portal,
}: TransparencyPortalSectionProps) {
  const { data, snapshot, rubricColumns } = portal;
  const displayCode =
    snapshot.verificationResult.normalizedCode || data.certificates[0]?.code || '';

  return (
    <section id="transparency-portal" className="section">
      <div className="container">
        <SectionHeader
          badge={copy.badge}
          tone="emerald"
          title={copy.title}
          highlight={copy.highlight}
          subtitle={copy.subtitle}
        />

        <div className="tp-shell">
          <div className="glass-card tp-topbar">
            <div className="tp-topbar-left">
              <span className="tp-logo-box" aria-hidden="true">
                <Hexagon size={18} />
              </span>
              <strong>{copy.portalTitle}</strong>
              <Badge tone="emerald">{copy.auditedBadge}</Badge>
            </div>
            <span className="tp-url-chip">
              <Lock size={12} aria-hidden="true" />
              hackathon.truncgil.com/verify/{displayCode}
            </span>
          </div>

          <div className="tp-main-grid">
            <ScoreBreakdownCard
              copy={copy}
              columns={rubricColumns}
              submissions={snapshot.rankedSubmissions}
            />
            <CertificateVerifyCard
              copy={copy}
              verifyCode={portal.verifyCode}
              certificates={data.certificates}
              result={snapshot.verificationResult}
              onChangeCode={portal.setVerifyCode}
            />
          </div>

          <JuryScoringPanel
            copy={copy}
            activeJuryLabel={data.activeJuryLabel}
            columns={rubricColumns}
            submissions={snapshot.rankedSubmissions}
            selectedSubmissionId={portal.selectedSubmissionId}
            onSelectSubmission={portal.setSelectedSubmissionId}
            onUpdateScore={portal.updateSubmissionScore}
            onUpdateComment={portal.updateSubmissionComment}
          />
        </div>
      </div>
    </section>
  );
}
