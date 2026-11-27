import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ProductionProjects from './components/ProductionProjects';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import FloatingCTA from './components/FloatingCTA';
import VisitorTracker from './components/VisitorTracker';
import CommandPalette from './components/CommandPalette';
import XRayOverlay from './components/XRayOverlay';
import PortfolioTwinModal from './components/PortfolioTwinModal';
import ResumeModal from './components/ResumeModal';
import ScrollStoryRail from './components/ScrollStoryRail';
import { PortfolioUXProvider, usePortfolioUX } from './context/PortfolioUXContext';

const PortfolioShell: React.FC = () => {
  const { isCommandOpen, isTwinOpen, isShowcaseOpen, isResumeOpen } = usePortfolioUX();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smoothly route all in-page anchor links through Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { duration: 1.15 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause background smooth scroll & lock body when any modal is open
  useEffect(() => {
    const anyModalOpen = isCommandOpen || isTwinOpen || isShowcaseOpen || isResumeOpen;
    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    document.body.classList.toggle('printing-resume', isResumeOpen);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('printing-resume');
    };
  }, [isCommandOpen, isTwinOpen, isShowcaseOpen, isResumeOpen]);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      <VisitorTracker />
      <CustomCursor />
      <Navbar />
      <ScrollStoryRail />
      <XRayOverlay />
      <CommandPalette />
      <PortfolioTwinModal />
      <ResumeModal />

      <main className="relative">
        <Hero />
        <About />
        <ProductionProjects />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <FloatingCTA />
    </div>
  );
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioUXProvider>
        <PortfolioShell />
      </PortfolioUXProvider>
    </MotionConfig>
  );
}

export default App;
