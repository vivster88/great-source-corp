import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CareersSection } from './components/CareersSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ServicesAndProcessSection } from './components/ServicesAndProcessSection';

const OBSERVED_SECTIONS = ['about', 'track-record', 'services', 'careers', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [preselectedTopic, setPreselectedTopic] = useState<string>('');
  const [contactFocusTrigger, setContactFocusTrigger] = useState<number>(0);
  const [privacyOpen, setPrivacyOpen] = useState<boolean>(false);

  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateToContact = (topic?: string) => {
    if (topic) {
      setPreselectedTopic(topic);
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setContactFocusTrigger((n) => n + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141517]">
      <Header
        activeSection={activeSection}
        onLetsTalk={() => navigateToContact('General business enquiry')}
      />

      <main id="main" className="flex-1 outline-none" tabIndex={-1}>
        <HeroSection
          onDiscussNeeds={() => navigateToContact('General business enquiry')}
        />
        <AboutSection
          onDiscussRequirements={() => navigateToContact('General business enquiry')}
        />
        <ServicesAndProcessSection
          onSelectInquiryTopic={(topic) => navigateToContact(topic)}
        />
        <CareersSection
          onProposeCollaboration={() => navigateToContact('Collaboration / Partnership')}
        />
        <ContactSection
          preselectedTopic={preselectedTopic}
          focusTrigger={contactFocusTrigger}
        />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
