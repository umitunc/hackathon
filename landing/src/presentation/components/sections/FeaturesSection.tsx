import { Activity, Award, Calendar, GitBranch, Scale, Users } from 'lucide-react';
import type { FeatureItem, SectionHeadingCopy } from '@domain/entities/LandingContent';
import { Badge } from '@presentation/components/common/Badge';
import { SectionHeader } from '@presentation/components/common/SectionHeader';
import { SwipeMarquee } from '@presentation/components/common/SwipeMarquee';

interface FeaturesSectionProps {
  heading: SectionHeadingCopy;
  features: readonly FeatureItem[];
}

function renderIcon(icon: FeatureItem['icon']) {
  switch (icon) {
    case 'calendar':
      return <Calendar size={20} />;
    case 'users':
      return <Users size={20} />;
    case 'activity':
      return <Activity size={20} />;
    case 'git-branch':
      return <GitBranch size={20} />;
    case 'scale':
      return <Scale size={20} />;
    case 'award':
      return <Award size={20} />;
  }
}

export function FeaturesSection({ heading, features }: FeaturesSectionProps) {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHeader
          badge={heading.badge}
          tone="amber"
          title={heading.title}
          highlight={heading.highlight}
          subtitle={heading.subtitle}
        />

        <SwipeMarquee speedPxPerSec={38} ariaLabel={heading.title}>
          {features.map((feature) => (
            <article key={feature.id} className="glass-card feature-card marquee-card">
              <div className="feature-icon-row">
                <span className="feature-icon-box" aria-hidden="true">
                  {renderIcon(feature.icon)}
                </span>
                <Badge tone={feature.badgeTone}>{feature.badge}</Badge>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </SwipeMarquee>
      </div>
    </section>
  );
}
