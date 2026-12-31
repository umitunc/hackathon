import { CheckCircle2, Search, ShieldX, Trophy } from 'lucide-react';
import type {
  CertificateRecord,
  CertificateVerificationResult,
} from '@domain/entities/TransparencyPortal';
import { Badge } from '@presentation/components/common/Badge';
import type { TransparencyPortalCopy } from '@presentation/utils/transparencyPortalCopy';

interface CertificateVerifyCardProps {
  readonly copy: TransparencyPortalCopy;
  readonly verifyCode: string;
  readonly certificates: readonly CertificateRecord[];
  readonly result: CertificateVerificationResult;
  readonly onChangeCode: (code: string) => void;
}

const CERT_QR: readonly string[] = [
  '1110111',
  '1010011',
  '1110101',
  '0011100',
  '1101011',
  '1001101',
  '1110111',
];

export function CertificateVerifyCard({
  copy,
  verifyCode,
  certificates,
  result,
  onChangeCode,
}: CertificateVerifyCardProps) {
  const cert = result.certificate;

  return (
    <div className="glass-card tp-panel tp-cert-panel">
      <div className="tp-cert-top">
        <h3>{copy.certTitle}</h3>
        <Badge tone={result.found ? 'emerald' : 'rose'}>
          {result.found ? copy.certVerifiedBadge : copy.certNotFoundBadge}
        </Badge>
      </div>

      <div className="tp-verify-row">
        <Search size={14} aria-hidden="true" />
        <input
          type="text"
          className="tp-verify-input"
          value={verifyCode}
          onChange={(e) => onChangeCode(e.target.value)}
          placeholder={copy.certLookupPlaceholder}
          aria-label={copy.certLookupPlaceholder}
        />
      </div>

      <div className="tp-code-chips">
        {certificates.map((item) => (
          <button
            key={item.code}
            type="button"
            className={`tp-code-chip ${
              result.normalizedCode === item.code ? 'tp-code-chip--active' : ''
            }`}
            onClick={() => onChangeCode(item.code)}
          >
            {item.code}
          </button>
        ))}
      </div>

      {result.found && cert ? (
        <div className="tp-cert-frame">
          <span className="tp-cert-trophy" aria-hidden="true">
            <Trophy size={26} />
          </span>
          <strong className="tp-cert-award">{cert.awardTitle}</strong>
          <span className="tp-cert-event">{cert.eventTitle}</span>
          <span className="tp-cert-presented">{copy.certPresentedTo}</span>
          <strong className="tp-cert-recipient">{cert.recipientName}</strong>
          <span className="tp-cert-score">
            {copy.certFinalScore} {cert.finalScore.toFixed(1)} {copy.pointsUnit}
          </span>
          <p className="tp-cert-caption">{copy.certCaption}</p>

          <div className="tp-cert-footer">
            <div className="tp-qr-box" aria-hidden="true">
              {CERT_QR.flatMap((row, r) =>
                row
                  .split('')
                  .map((cell, c) => (
                    <span
                      key={`${r}-${c}`}
                      className={cell === '1' ? 'tp-qr-on' : 'tp-qr-off'}
                    />
                  )),
              )}
            </div>
            <div className="tp-cert-proof">
              <span className="tp-crypto-pill">
                <CheckCircle2 size={12} aria-hidden="true" />
                {copy.certCryptoPrefix}
                {cert.code}
              </span>
              <div className="tp-sig-row">
                <span>{copy.certCommittee}</span>
                <span>{copy.certProof}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="tp-cert-invalid">
          <ShieldX size={28} aria-hidden="true" />
          <p>{copy.certNotFoundText}</p>
        </div>
      )}
    </div>
  );
}
