import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, ArrowUp } from 'lucide-react';
import { usePortfolioUX } from '../context/PortfolioUXContext';

const FloatingCTA: React.FC = () => {
  const { openTwin } = usePortfolioUX();
  const [showTop, setShowTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const current = window.scrollY;
      setShowTop(current > 360);
      setScrollProgress(Math.min(1, Math.max(0, current / maxScroll)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ringCircumference = 2 * Math.PI * 18;
  const strokeDashoffset = ringCircumference * (1 - scrollProgress);

  return (
    <motion.div
      className="resume-no-print fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex items-center gap-2 sm:gap-2.5"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.4, type: 'spring', stiffness: 200 }}
    >
      {/* Back to Top Button with Circular Scroll Progress */}
      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#hero"
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.22 }}
            className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-zinc-950/90 border border-white/15 hover:border-white/35 text-zinc-200 hover:text-white flex items-center justify-center shadow-2xl backdrop-blur-xl transition-colors"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 44 44"
              aria-hidden="true"
            >
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="#34d399"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <ArrowUp className="w-4 h-4 relative z-10" aria-hidden="true" />
          </motion.a>
        )}
      </AnimatePresence>

      {/* AI Twin Trigger */}
      <motion.button
        type="button"
        onClick={() => openTwin('chat')}
        aria-label="Open Manas AI Twin and Recruiter Fit Analyzer"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-full bg-zinc-950/90 border border-emerald-500/35 text-emerald-300 hover:border-emerald-400/60 hover:text-white shadow-2xl backdrop-blur-xl text-xs font-mono transition-colors"
      >
        <Sparkles className="w-4 h-4 text-emerald-400" aria-hidden="true" />
        <span className="hidden sm:inline">Ask AI Twin</span>
      </motion.button>

      {/* Contact CTA */}
      <a href="#contact" className="relative group" aria-label="Jump to contact section">
        <span className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
        <span className="absolute inset-[-4px] rounded-full bg-white/10 animate-pulse" />

        <motion.div
          className="relative flex items-center gap-2 sm:gap-2.5 bg-white text-black px-4 py-3 sm:px-5 sm:py-3.5 rounded-full font-bold shadow-2xl shadow-white/20 overflow-hidden text-sm"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle size={18} className="relative z-10" aria-hidden="true" />
          <span className="relative z-10 hidden sm:inline">Let&apos;s Talk</span>
          <span className="relative z-10 w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </motion.div>
      </a>
    </motion.div>
  );
};

export default FloatingCTA;
