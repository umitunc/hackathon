import { CheckCircle2, QrCode, ShieldAlert } from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type { QrCheckInPass } from '@domain/entities/MentorQuota';
import { Badge } from '@presentation/components/common/Badge';
import type { MentorQuotaCopy } from '@presentation/utils/mentorQuotaCopy';

interface QrAndCoiSidebarProps {
  readonly copy: MentorQuotaCopy;
  readonly qrPasses: readonly QrCheckInPass[];
  readonly activePassCode: string;
  readonly coiBlockedCount: number;
  readonly onSelectPass: (code: string) => void;
  readonly onVerifyPass: (code: string) => void;
}

const QR_BLOCKS: readonly string[] = [
  '1110111',
  '1011001',
  '1110111',
  '0011010',
  '1101101',
  '1001011',
  '1110101',
];

export function QrAndCoiSidebar({
  copy,
  qrPasses,
  activePassCode,
  coiBlockedCount,
  onSelectPass,
  onVerifyPass,
}: QrAndCoiSidebarProps) {
  const activePass =
    qrPasses.find((item) => item.code === activePassCode) ?? qrPasses[0];

  return (
    <div className="mq-right-col">
      {activePass && (
        <div className="glass-card mq-qr-card">
          <h3>{copy.qrTitle}</h3>

          <div className="mq-pass-tabs" role="tablist" aria-label={copy.qrTitle}>
            {qrPasses.map((pass) => (
              <button
                key={pass.code}
                type="button"
                role="tab"
                aria-selected={pass.code === activePass.code}
                className={`mq-chip-btn ${
                  pass.code === activePass.code ? 'mq-chip-btn--active' : ''
                }`}
                onClick={() => onSelectPass(pass.code)}
              >
                #{pass.code}
              </button>
            ))}
          </div>

          <div className="mq-qr-frame" aria-label={`QR ${activePass.code}`}>
            <div className="mq-qr-grid" aria-hidden="true">
              {QR_BLOCKS.flatMap((row, rIdx) =>
                row
                  .split('')
                  .map((cell, cIdx) => (
                    <span
                      key={`${rIdx}-${cIdx}`}
                      className={cell === '1' ? 'mq-qr-cell--on' : 'mq-qr-cell--off'}
                    />
                  )),
              )}
            </div>
          </div>

          <Badge tone={activePass.verified ? 'emerald' : 'amber'}>
            {activePass.verified ? (
              <>
                <CheckCircle2 size={12} aria-hidden="true" />
                {copy.qrVerifiedBadge} · {activePass.hall}
              </>
            ) : (
              <>
                <QrCode size={12} aria-hidden="true" />
                {copy.qrPendingBadge}
              </>
            )}
          </Badge>

          <p className="mq-qr-meta">
            Pass #{activePass.code} · {activePass.seat}
            {activePass.verifiedAtUtc ? ` · ${activePass.verifiedAtUtc}` : ''}
          </p>

          {!activePass.verified && (
            <Button
              variant="filled"
              size="sm"
              pill
              onClick={() => onVerifyPass(activePass.code)}
            >
              <CheckCircle2 size={14} aria-hidden="true" />
              {copy.qrConfirmBtn}
            </Button>
          )}
        </div>
      )}

      <div className="glass-card mq-coi-card">
        <h3>{copy.coiTitle}</h3>
        <span className="mq-coi-icon" aria-hidden="true">
          <ShieldAlert size={28} />
        </span>
        <strong className="mq-coi-headline">{copy.coiHeadline}</strong>
        <Badge tone="rose">{copy.coiGuardBadge}</Badge>
        <p className="mq-coi-body">
          {copy.coiBodyPrefix} <strong>{coiBlockedCount}</strong>{' '}
          {copy.coiBodySuffix}
        </p>
      </div>
    </div>
  );
}
