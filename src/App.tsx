import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { StatsSection } from './components/StatsSection';
import { SubsidiariesSection } from './components/SubsidiariesSection';
import { INQUIRY_SUBJECTS } from './data/radisData';

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<string>(INQUIRY_SUBJECTS[0]);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    if (items.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const offset = Math.min(window.scrollY || 0, 1200);
      document.documentElement.style.setProperty('--parallax-offset', `${offset}px`);
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };
    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToContact = (subject?: string) => {
    if (subject) {
      setSelectedSubject(subject);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1622] text-[#1E293B]">
      <Navbar onRequestConsultation={() => scrollToContact()} />
      <main>
        <HeroSection onNavigateContact={() => scrollToContact()} />
        <AboutSection />
        <ServicesSection onSelectService={(subject) => scrollToContact(subject)} />
        <SubsidiariesSection onSelectInquiry={(subject) => scrollToContact(subject)} />
        <StatsSection />
        <ProcessSection />
      </main>
      <ContactFooterSection
        selectedSubject={selectedSubject}
        onSubjectChange={setSelectedSubject}
      />
    </div>
  );
}
