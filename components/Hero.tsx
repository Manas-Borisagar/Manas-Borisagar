import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Command, Sparkles, FileText } from 'lucide-react';
import { HERO_DATA, SOCIAL_LINKS } from '../constants';
import BackgroundEffect from './BackgroundEffect';
import { usePortfolioUX } from '../context/PortfolioUXContext';

const Hero: React.FC = () => {
  const { openCommandPalette, openTwin, openResume } = usePortfolioUX();
  const [istTime, setIstTime] = useState<string>('');
  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loadPhase, setLoadPhase] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Track mouse for parallax
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX - innerWidth / 2) / 50);
      mouseY.set((clientY - innerHeight / 2) / 50);
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // Snappy cinematic load sequence
  useEffect(() => {
    const t1 = window.setTimeout(() => setLoadPhase(1), 80);
    const t2 = window.setTimeout(() => setLoadPhase(2), 320);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Context-aware Rajkot IST clock
  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Typewriter
  useEffect(() => {
    if (loadPhase < 2) return;
    const currentRole = HERO_DATA.roles[textIndex];
    const typeSpeed = isDeleting ? 35 : 70;
    const pauseTime = 2500;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % HERO_DATA.roles.length);
      } else {
        setDisplayText(isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1));
      }
    }, typeSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textIndex, loadPhase]);

  const nameLetters = "Manas".split('');
  const tagline = "Borisagar".split('');

  // Crisp letter reveal (no 3D preserve-3d / scale raster blur on text)
  const letterVariants = {
    hidden: (i: number) => ({
      opacity: 0,
      y: 36 + i * 2,
    }),
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay: i * 0.045,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  // Staggered reveal - crisp GPU opacity/y
  const glitchReveal = {
    hidden: {
      opacity: 0,
      y: 14,
    },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay: Math.min(delay, 0.35),
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  // Morphing shapes - UNIQUE
  const morphVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 2, ease: "easeInOut" }
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-24 pb-16 px-4 md:px-6 bg-black"
    >
      <BackgroundEffect />

      {/* Cinematic wipe reveal */}
      <AnimatePresence>
        {loadPhase === 0 && (
          <motion.div
            className="fixed inset-0 bg-black z-[60]"
            initial={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: 'right' }}
          >
            {/* Vertical scan line */}
            <motion.div
              className="absolute top-0 left-0 w-[2px] h-full bg-white"
              initial={{ left: '100%' }}
              exit={{ left: '0%' }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Geometric accent lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
        <motion.line
          x1="0" y1="50%" x2="100%" y2="50%"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={loadPhase >= 2 ? { pathLength: 1 } : {}}
          transition={{ duration: 2, delay: 0.5 }}
        />
        <motion.line
          x1="50%" y1="0" x2="50%" y2="100%"
          stroke="rgba(255,255,255,0.02)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={loadPhase >= 2 ? { pathLength: 1 } : {}}
          transition={{ duration: 2, delay: 0.7 }}
        />
      </svg>

      {/* Mouse-reactive ambient orb */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)',
          x: smoothMouseX,
          y: smoothMouseY,
          left: 'calc(50% - 300px)',
          top: 'calc(50% - 300px)'
        }}
      />

      {/* Main content */}
      <motion.div
        style={{ y, opacity }}
        className="max-w-6xl w-full z-10 flex flex-col items-center text-center relative"
      >
        {/* Top mini badge - ultra minimal */}
        <motion.div
          variants={glitchReveal}
          custom={0.3}
          initial="hidden"
          animate={loadPhase >= 2 ? "visible" : "hidden"}
          className="mb-8 md:mb-10"
        >
          <span className="inline-flex items-center gap-3 text-[10px] md:text-xs tracking-[0.3em] uppercase text-zinc-600">
            <motion.span
              className="w-8 h-[1px] bg-zinc-700"
              initial={{ scaleX: 0 }}
              animate={loadPhase >= 2 ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
            <span className="flex items-center gap-2">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              Available
            </span>
            <motion.span
              className="w-8 h-[1px] bg-zinc-700"
              initial={{ scaleX: 0 }}
              animate={loadPhase >= 2 ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            />
          </span>
        </motion.div>

        {/* Name - crisp retina typography */}
        <div className="relative mb-2">
          <motion.div className="flex justify-center">
            {nameLetters.map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate={loadPhase >= 1 ? "visible" : "hidden"}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tight text-white inline-block antialiased"
                whileHover={{
                  y: -6,
                  color: '#a3a3a3',
                  transition: { duration: 0.2 }
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>

          {/* Last name - elegant accent */}
          <motion.div
            className="flex justify-center mt-1"
            initial={{ opacity: 0, y: 16 }}
            animate={loadPhase >= 1 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.28, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {tagline.map((letter, i) => (
              <motion.span
                key={i}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-light tracking-[0.2em] text-zinc-600 inline-block antialiased"
                initial={{ opacity: 0, y: 14 }}
                animate={loadPhase >= 1 ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.32 + i * 0.03, duration: 0.5 }}
                whileHover={{
                  color: '#ffffff',
                  transition: { duration: 0.2 }
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Signature line with code brackets - UNIQUE */}
        <motion.div
          className="flex items-center gap-4 my-8 md:my-10"
          initial={{ opacity: 0 }}
          animate={loadPhase >= 2 ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.span
            className="text-zinc-700 text-lg font-mono"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {'<'}
          </motion.span>
          <motion.div
            className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-zinc-600 to-transparent"
            initial={{ scaleX: 0 }}
            animate={loadPhase >= 2 ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <motion.span
            className="text-[10px] tracking-[0.3em] uppercase text-zinc-600"
          >
            Web Developer
          </motion.span>
          <motion.div
            className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-zinc-600 to-transparent"
            initial={{ scaleX: 0 }}
            animate={loadPhase >= 2 ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
          />
          <motion.span
            className="text-zinc-700 text-lg font-mono"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            {'/>'}
          </motion.span>
        </motion.div>

        {/* Dynamic role with code-style aesthetic */}
        <motion.div
          className="mb-10 md:mb-12"
          variants={glitchReveal}
          custom={0.5}
          initial="hidden"
          animate={loadPhase >= 2 ? "visible" : "hidden"}
        >
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-zinc-950/50 border border-zinc-800/50 backdrop-blur-sm">
            <span className="text-zinc-600 font-mono text-sm">const role =</span>
            <span className="text-white font-mono text-sm md:text-base">
              "{displayText}"
            </span>
            <motion.span
              className="w-[2px] h-4 bg-emerald-400 rounded-full"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* CTA - Minimal, Premium */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 z-20"
          variants={glitchReveal}
          custom={0.7}
          initial="hidden"
          animate={loadPhase >= 2 ? "visible" : "hidden"}
        >
          <motion.a
            href="#projects"
            className="group relative w-full sm:w-auto px-8 py-4 bg-white text-black font-medium text-xs tracking-[0.25em] uppercase overflow-hidden flex items-center justify-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Explore Work
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
            <motion.div
              className="absolute inset-0 bg-zinc-200"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.a>

          <motion.a
            href="#contact"
            className="group w-full sm:w-auto text-center px-8 py-4 border border-zinc-800 text-zinc-400 font-medium text-xs tracking-[0.25em] uppercase hover:text-white hover:border-zinc-600 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)' }}
          >
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Interactive Developer Quick-Launch Bar */}
        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5 z-20"
          initial={{ opacity: 0, y: 12 }}
          animate={loadPhase >= 2 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <button
            type="button"
            onClick={openResume}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-200 hover:text-white transition-all"
          >
            <FileText className="w-3 h-3 text-emerald-400" aria-hidden="true" />
            <span>View Resume</span>
          </button>
          <button
            type="button"
            onClick={() => openCommandPalette('commands')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white transition-all"
          >
            <Command className="w-3 h-3 text-zinc-400" aria-hidden="true" />
            <span>⌘K Command Hub</span>
          </button>
          <button
            type="button"
            onClick={() => openTwin('fit')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-[11px] font-mono text-emerald-300 transition-all"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" aria-hidden="true" />
            <span>Recruiter JD Fit Check</span>
          </button>
          {istTime && (
            <span className="text-[11px] font-mono text-zinc-500 px-2">
              Rajkot, IN · {istTime}
            </span>
          )}
        </motion.div>



        {/* Social - Minimal line style */}
        <motion.div
          className="flex items-center gap-6 mt-14 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={loadPhase >= 2 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.div className="w-12 h-[1px] bg-zinc-800" />
          {SOCIAL_LINKS.map((link, i) => (
            <motion.a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 hover:text-white transition-colors duration-300"
              initial={{ opacity: 0, y: 10 }}
              animate={loadPhase >= 2 ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 + i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <i className={`${link.iconClass} text-lg`}></i>
            </motion.a>
          ))}
          <motion.div className="w-12 h-[1px] bg-zinc-800" />
        </motion.div>
      </motion.div>

      {/* Floating code snippets - UNIQUE */}
      <motion.div
        className="absolute left-8 top-1/3 text-[10px] font-mono text-zinc-800 hidden lg:block"
        initial={{ opacity: 0, x: -20 }}
        animate={loadPhase >= 2 ? { opacity: 0.4, x: 0 } : {}}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {'// crafting pixels'}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute right-8 top-1/2 text-[10px] font-mono text-zinc-800 hidden lg:block"
        initial={{ opacity: 0, x: 20 }}
        animate={loadPhase >= 2 ? { opacity: 0.4, x: 0 } : {}}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        >
          {'{ passion: "code" }'}
        </motion.div>
      </motion.div>

      {/* Elegant scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={loadPhase >= 2 ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          className="w-[1px] h-12 bg-gradient-to-b from-zinc-600 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Corner tech accents */}
      <motion.div
        className="absolute bottom-8 left-8 text-[9px] font-mono text-zinc-800 hidden md:block"
        initial={{ opacity: 0 }}
        animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
        transition={{ delay: 1.6 }}
      >
        v2.0.24
      </motion.div>
      <motion.div
        className="absolute bottom-8 right-8 text-[9px] font-mono text-zinc-800 hidden md:block"
        initial={{ opacity: 0 }}
        animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
        transition={{ delay: 1.7 }}
      >
        © MANAS
      </motion.div>
    </section>
  );
};

export default Hero;