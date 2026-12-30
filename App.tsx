/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { CrestRevealSection } from './components/CrestRevealSection';
import { DarkFooter } from './components/DarkFooter';
import { HeroSlider } from './components/HeroSlider';
import { InquiryModal } from './components/InquiryModal';
import { IntroSplash } from './components/IntroSplash';
import { MenuDrawer } from './components/MenuDrawer';
import { NationAndExperience } from './components/NationAndExperience';
import { NoticesAndChoose } from './components/NoticesAndChoose';
import { OpeningCountdown } from './components/OpeningCountdown';
import { PortalsModal } from './components/PortalsModal';
import { PortalsSection, type PortalKey } from './components/PortalsSection';
import { TeachersDirectory } from './components/TeachersDirectory';
import { ValuesCarousel } from './components/ValuesCarousel';
import { VoicesSpotlight } from './components/VoicesSpotlight';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('General Inquiry');
  const [portalOpen, setPortalOpen] = useState(false);
  const [activePortal, setActivePortal] = useState<PortalKey>('student');

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const navigateTo = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openInquiry = (topic = 'General Inquiry') => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
  };

  const openPortal = (portal: PortalKey) => {
    setActivePortal(portal);
    setPortalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#232625]">
      {showIntro && <IntroSplash onComplete={handleIntroComplete} />}

      <MenuDrawer
        open={menuOpen}
        onToggle={() => setMenuOpen((prev) => !prev)}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
        onOpenPortal={openPortal}
        onOpenInquiry={openInquiry}
      />

      <main>
        <HeroSlider onNavigate={navigateTo} onOpenPortal={openPortal} />
        <OpeningCountdown />
        <CrestRevealSection />
        <ValuesCarousel onNavigate={navigateTo} />
        <VoicesSpotlight onNavigate={navigateTo} />
        <TeachersDirectory />
        <NationAndExperience onOpenPortal={openPortal} />
        <NoticesAndChoose onOpenInquiry={openInquiry} onNavigate={navigateTo} />
        <PortalsSection onOpenPortal={openPortal} />
      </main>

      <DarkFooter onNavigate={navigateTo} onOpenInquiry={openInquiry} />

      <InquiryModal
        open={inquiryOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />

      <PortalsModal
        open={portalOpen}
        initialPortal={activePortal}
        onClose={() => setPortalOpen(false)}
      />
    </div>
  );
}
