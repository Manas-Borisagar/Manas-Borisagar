import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, X } from 'lucide-react';
import { usePortfolioUX } from '../context/PortfolioUXContext';

const XRayOverlay: React.FC = () => {
  const { isXRayMode, toggleXRayMode } = usePortfolioUX();
  const [fps, setFps] = useState(60);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    if (!isXRayMode) return;

    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frameCount += 1;
      if (now - lastTime >= 500) {
        setFps(Math.min(144, Math.round((frameCount * 1000) / (now - lastTime))));
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const updateMetrics = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      setScrollPct(Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    window.addEventListener('scroll', updateMetrics, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateMetrics);
      window.removeEventListener('scroll', updateMetrics);
    };
  }, [isXRayMode]);

  return (
    <AnimatePresence>
      {isXRayMode && (
        <motion.aside
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-950/95 border border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.2)] backdrop-blur-xl font-mono text-[11px] text-zinc-200"
          aria-label="Blueprint X-Ray Telemetry HUD"
        >
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            X-RAY
          </span>
          <span className="text-zinc-600">|</span>
          <span>{fps} FPS</span>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <span className="hidden sm:inline">
            {viewport.w}×{viewport.h}
          </span>
          <span className="text-zinc-600">|</span>
          <span>{scrollPct}%</span>
          <button
            type="button"
            onClick={toggleXRayMode}
            aria-label="Exit Blueprint X-Ray Mode"
            className="ml-1 p-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default XRayOverlay;
