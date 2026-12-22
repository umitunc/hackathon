import type { ReactNode } from 'react';
import type { BadgeTone } from '@domain/entities/LandingContent';

interface BadgeProps {
  tone?: BadgeTone;
  pulse?: boolean;
  children: ReactNode;
}

export function Badge({ tone = 'amber', pulse = false, children }: BadgeProps) {
  return (
    <span className={`hk-badge hk-badge--${tone}`}>
      {pulse && <span className="pulse-dot" />}
      {children}
    </span>
  );
}
