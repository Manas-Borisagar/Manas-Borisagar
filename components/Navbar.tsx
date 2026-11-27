import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Command, Layers, Sparkles, FileText } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { usePortfolioUX } from '../context/PortfolioUXContext';

const MotionDiv = motion.div as any;
const MotionA = motion.a as any;

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openCommandPalette, isXRayMode, toggleXRayMode, openTwin, openResume } = usePortfolioUX();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${scrolled
          ? 'bg-black/80 backdrop-blur-xl border-white/10 py-3'
          : 'bg-transparent border-transparent py-6'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#hero" className="text-2xl font-display font-bold tracking-tighter text-white group">
            Manas<span className="text-white/50 group-hover:text-white transition-colors">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group py-2"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openCommandPalette('commands')}
                aria-label="Open Command Hub (Cmd+K)"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-zinc-300 hover:text-white hover:border-white/30 text-xs font-mono transition-all"
              >
                <Command className="w-3.5 h-3.5" aria-hidden="true" />
                <span>⌘K</span>
              </button>
              <button
                type="button"
                onClick={toggleXRayMode}
                aria-label="Toggle Blueprint X-Ray Mode (Shift+X)"
                title="Blueprint X-Ray Mode (Shift+X)"
                className={`p-2 rounded-full border transition-all ${
                  isXRayMode
                    ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                    : 'bg-white/5 border-white/15 text-zinc-400 hover:text-white hover:border-white/30'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={openResume}
                aria-label="View Resume"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-zinc-200 hover:text-white hover:border-white/35 text-xs font-mono transition-all"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>Resume</span>
              </button>
              <a
                href="#contact"
                className="px-5 py-2 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-black transition-all duration-300"
              >
                Hire Me
              </a>
            </div>
          </nav>

          {/* Invisible spacer for mobile to maintain layout */}
          <div className="w-10 h-10 md:hidden" />
        </div>
      </header>

      {/* Mobile Toggle - FIXED POSITION outside header */}
      <button
        className={`md:hidden fixed top-4 right-4 z-[100] text-white p-3 rounded-xl transition-all duration-300 ${isOpen
            ? 'bg-white/10 backdrop-blur-xl'
            : scrolled
              ? 'bg-black/80 backdrop-blur-xl border border-white/10'
              : 'bg-black/50 backdrop-blur-sm'
          }`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <motion.div
          initial={false}
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.div>
      </button>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-5 py-20 px-6 overflow-y-auto md:hidden z-[90]"
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/50 via-black to-black" />

            {NAV_ITEMS.map((item, i) => (
              <MotionA
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                className="relative text-2xl sm:text-3xl font-display font-bold text-white hover:text-zinc-400 tracking-wide z-10"
              >
                {item.name}
              </MotionA>
            ))}

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 mt-3">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openResume();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-black text-xs font-mono font-semibold"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openCommandPalette('commands');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-mono"
              >
                <Command className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Command Hub</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openTwin('chat');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>AI Twin</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  toggleXRayMode();
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-mono ${
                  isXRayMode
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/15 text-zinc-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>X-Ray</span>
              </button>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;