import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem, SectionHeadingCopy } from '@domain/entities/LandingContent';
import { SectionHeader } from '@presentation/components/common/SectionHeader';

interface FaqSectionProps {
  heading: SectionHeadingCopy;
  items: readonly FaqItem[];
}

export function FaqSection({ heading, items }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? '');

  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHeader
          badge={heading.badge}
          tone="cyan"
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />

        <div className="faq-list">
          {items.map((item) => {
            const isOpen = item.id === openId;
            return (
              <div key={item.id} className="glass-card faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`faq-chevron${isOpen ? ' faq-chevron--open' : ''}`}
                  />
                </button>
                {isOpen && <p className="faq-answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
