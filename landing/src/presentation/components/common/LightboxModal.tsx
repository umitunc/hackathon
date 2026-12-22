import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from 'truncgil-uxigl';

interface LightboxModalProps {
  isOpen: boolean;
  title: string;
  imageSrc: string;
  closeLabel: string;
  onClose: () => void;
}

export function LightboxModal({
  isOpen,
  title,
  imageSrc,
  closeLabel,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-bar">
          <strong style={{ fontSize: 14 }}>{title}</strong>
          <Button
            variant="glass"
            size="sm"
            pill
            leadingIcon={<X size={14} />}
            onClick={onClose}
            aria-label={closeLabel}
          >
            {closeLabel}
          </Button>
        </div>
        <img src={imageSrc} alt={title} style={{ width: '100%', display: 'block' }} />
      </div>
    </div>
  );
}
