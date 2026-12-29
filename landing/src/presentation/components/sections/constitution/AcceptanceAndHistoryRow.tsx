import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckSquare,
  History,
  Plus,
  Trash2,
} from 'lucide-react';
import { Button } from 'truncgil-uxigl';
import type {
  AcceptanceCriterion,
  ConstitutionVersionRecord,
} from '@domain/entities/ConstitutionStudio';
import { Badge } from '@presentation/components/common/Badge';
import type { ConstitutionStudioCopy } from '@presentation/utils/constitutionStudioCopy';

interface AcceptanceAndHistoryRowProps {
  readonly copy: ConstitutionStudioCopy;
  readonly acceptanceCriteria: readonly AcceptanceCriterion[];
  readonly versions: readonly ConstitutionVersionRecord[];
  readonly onAddAcceptance: (label: string, required: boolean) => void;
  readonly onToggleRequired: (id: string) => void;
  readonly onDeleteAcceptance: (id: string) => void;
  readonly onMoveAcceptance: (index: number, delta: -1 | 1) => void;
}

export function AcceptanceAndHistoryRow({
  copy,
  acceptanceCriteria,
  versions,
  onAddAcceptance,
  onToggleRequired,
  onDeleteAcceptance,
  onMoveAcceptance,
}: AcceptanceAndHistoryRowProps) {
  const [newLabel, setNewLabel] = useState('');

  function handleAdd() {
    if (!newLabel.trim()) return;
    onAddAcceptance(newLabel, true);
    setNewLabel('');
  }

  return (
    <div className="cs-bottom-grid">
      <div className="glass-card cs-panel">
        <div className="cs-sub-head">
          <CheckSquare size={17} aria-hidden="true" />
          <h3>{copy.acceptanceTitle}</h3>
        </div>

        <ul className="cs-acc-list">
          {acceptanceCriteria.map((item, index) => (
            <li key={item.id} className="cs-acc-row">
              <span className="cs-acc-label">{item.label}</span>
              <div className="cs-acc-actions">
                <button
                  type="button"
                  className="cs-badge-btn"
                  onClick={() => onToggleRequired(item.id)}
                >
                  <Badge tone={item.required ? 'emerald' : 'cobalt'}>
                    {item.required ? copy.requiredBadge : copy.optionalBadge}
                  </Badge>
                </button>
                <button
                  type="button"
                  className="cs-icon-btn"
                  disabled={index === 0}
                  onClick={() => onMoveAcceptance(index, -1)}
                  aria-label={copy.moveUpLabel}
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="cs-icon-btn"
                  disabled={index === acceptanceCriteria.length - 1}
                  onClick={() => onMoveAcceptance(index, 1)}
                  aria-label={copy.moveDownLabel}
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="cs-icon-btn cs-icon-btn--danger"
                  onClick={() => onDeleteAcceptance(item.id)}
                  aria-label={copy.deleteLabel}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="cs-acc-add">
          <input
            type="text"
            className="cs-input"
            placeholder={copy.acceptancePlaceholder}
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
          />
          <Button variant="glass" size="sm" pill onClick={handleAdd}>
            <Plus size={14} aria-hidden="true" />
            {copy.addAcceptanceBtn}
          </Button>
        </div>
      </div>

      <div className="glass-card cs-panel">
        <div className="cs-sub-head">
          <History size={17} aria-hidden="true" />
          <h3>{copy.versionsTitle}</h3>
        </div>
        <ul className="cs-ver-list">
          {versions.map((ver) => (
            <li key={ver.version} className="cs-ver-row">
              <div className="cs-ver-top">
                <div className="cs-ver-title">
                  <strong>{ver.version}</strong>
                  <Badge tone={ver.isGlobal ? 'cobalt' : 'amber'}>
                    {ver.label}
                  </Badge>
                </div>
                <span className="cs-ver-date">
                  {ver.updatedAtIso.slice(0, 10)}
                </span>
              </div>
              <p className="cs-ver-summary">{ver.summary}</p>
              <span className="cs-ver-author">{ver.author}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
