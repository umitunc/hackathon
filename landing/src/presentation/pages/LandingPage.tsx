import { Footer } from '@presentation/components/layout/Footer';
import { Navbar } from '@presentation/components/layout/Navbar';
import { ArchitectureSection } from '@presentation/components/sections/ArchitectureSection';
import { CommandCenterSection } from '@presentation/components/sections/CommandCenterSection';
import { ConstitutionStudioSection } from '@presentation/components/sections/ConstitutionStudioSection';
import { CtaSection } from '@presentation/components/sections/CtaSection';
import { CutoffMonitorSection } from '@presentation/components/sections/CutoffMonitorSection';
import { EventModesSection } from '@presentation/components/sections/EventModesSection';
import { FaqSection } from '@presentation/components/sections/FaqSection';
import { FeaturesSection } from '@presentation/components/sections/FeaturesSection';
import { HeroSection } from '@presentation/components/sections/HeroSection';
import { MockupGallerySection } from '@presentation/components/sections/MockupGallerySection';
import { TransparencyPortalSection } from '@presentation/components/sections/TransparencyPortalSection';
import { useCommandCenter } from '@presentation/hooks/useCommandCenter';
import { useConstitutionStudio } from '@presentation/hooks/useConstitutionStudio';
import { useCopySnippet } from '@presentation/hooks/useCopySnippet';
import { useCutoffMonitor } from '@presentation/hooks/useCutoffMonitor';
import { useLandingContent } from '@presentation/hooks/useLandingContent';
import { useDocumentSeo, useLocale } from '@presentation/hooks/useLocale';
import { useTheme } from '@presentation/hooks/useTheme';
import { useTransparencyPortal } from '@presentation/hooks/useTransparencyPortal';
import { getCommandCenterCopy } from '@presentation/utils/commandCenterCopy';
import { getConstitutionStudioCopy } from '@presentation/utils/constitutionStudioCopy';
import { getCutoffMonitorCopy } from '@presentation/utils/cutoffMonitorCopy';
import { getTransparencyPortalCopy } from '@presentation/utils/transparencyPortalCopy';

export function LandingPage() {
  const { locale, switchLocale } = useLocale();
  const content = useLandingContent(locale);
  const { theme, toggleTheme } = useTheme();
  const { copiedKey, copyText } = useCopySnippet(content.ui.copyToastTitle);
  const commandCenter = useCommandCenter();
  const commandCenterCopy = getCommandCenterCopy(locale);
  const cutoffMonitor = useCutoffMonitor();
  const cutoffMonitorCopy = getCutoffMonitorCopy(locale);
  const constitutionStudio = useConstitutionStudio();
  const constitutionStudioCopy = getConstitutionStudioCopy(locale);
  const transparencyPortal = useTransparencyPortal();
  const transparencyPortalCopy = getTransparencyPortalCopy(locale);

  useDocumentSeo(locale, content.seo);

  return (
    <>
      <Navbar
        links={content.navLinks}
        ui={content.ui}
        theme={theme}
        locale={locale}
        onToggleTheme={toggleTheme}
        onSwitchLocale={switchLocale}
      />
      <main>
        <HeroSection ui={content.ui} theme={theme} metrics={content.heroMetrics} />
        <FeaturesSection heading={content.ui.featuresHeading} features={content.features} />
        <EventModesSection
          ui={content.ui}
          theme={theme}
          modes={content.eventModes}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
        <MockupGallerySection ui={content.ui} theme={theme} slides={content.mockupSlides} />
        <CommandCenterSection
          copy={commandCenterCopy}
          scope={commandCenter.scope}
          snapshot={commandCenter.snapshot}
          onChangeScope={commandCenter.setScope}
        />
        <CutoffMonitorSection
          copy={cutoffMonitorCopy}
          snapshot={cutoffMonitor.snapshot}
          filter={cutoffMonitor.filter}
          onSelectRepo={cutoffMonitor.setRepoId}
          onChangeFilter={cutoffMonitor.setFilter}
        />
        <ConstitutionStudioSection
          copy={constitutionStudioCopy}
          studio={constitutionStudio}
        />
        <TransparencyPortalSection
          copy={transparencyPortalCopy}
          portal={transparencyPortal}
        />
        <ArchitectureSection
          ui={content.ui}
          layers={content.architectureLayers}
          techStack={content.techStack}
          quickStartCommand={content.quickStartCommand}
          copiedKey={copiedKey}
          onCopy={copyText}
        />
        <FaqSection heading={content.ui.faqHeading} items={content.faqItems} />
        <CtaSection ui={content.ui} />
      </main>
      <Footer ui={content.ui} />
    </>
  );
}
