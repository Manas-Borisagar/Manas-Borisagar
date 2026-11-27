import React, { useState, useRef } from 'react';
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';
import {
  Utensils,
  Keyboard,
  Globe,
  ArrowUpRight,
  CheckCircle2,
  Building2,
  Play,
  Network,
  Smartphone,
} from 'lucide-react';
import { PRODUCTION_PROJECTS } from '../constants';
import { ProductionProject } from '../types';
import { getSafeHttpUrl } from '../utils/security';
import ProjectVisualFrame from './ProjectVisualFrame';
import ZorkoQueueSandbox from './sandboxes/ZorkoQueueSandbox';
import TypingSandbox from './sandboxes/TypingSandbox';
import GraphVerseSandbox from './sandboxes/GraphVerseSandbox';
import PlacementPrepSandbox from './sandboxes/PlacementPrepSandbox';

const getProjectIcon = (id: string) => {
  switch (id) {
    case 'zorko-somu-cafe':
      return <Utensils className="w-5 h-5 text-white" aria-hidden="true" />;
    case 'typing-speed-test-app':
      return <Keyboard className="w-5 h-5 text-white" aria-hidden="true" />;
    case 'graphverse':
      return <Network className="w-5 h-5 text-white" aria-hidden="true" />;
    case 'placement-prep-app':
      return <Smartphone className="w-5 h-5 text-white" aria-hidden="true" />;
    default:
      return <Globe className="w-5 h-5 text-white" aria-hidden="true" />;
  }
};

const renderProductionSandbox = (id: string) => {
  switch (id) {
    case 'zorko-somu-cafe':
      return <ZorkoQueueSandbox />;
    case 'typing-speed-test-app':
      return <TypingSandbox />;
    case 'graphverse':
      return <GraphVerseSandbox />;
    case 'placement-prep-app':
      return <PlacementPrepSandbox />;
    default:
      return null;
  }
};

interface SplitProjectContentProps {
  project: ProductionProject;
  index: number;
  total: number;
  isSandboxActive: boolean;
  onToggleSandbox: (open: boolean) => void;
}

const SplitProjectContent: React.FC<SplitProjectContentProps> = ({
  project,
  index,
  total,
  isSandboxActive,
  onToggleSandbox,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 170, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 170, damping: 24 });
  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleStageLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const validatedLiveUrl = getSafeHttpUrl(project.liveUrl);
  const isCustomDomain =
    project.liveUrl.startsWith('https://') && !project.liveUrl.includes('github.com');
  const swapSides = index % 2 === 1;

  return (
    <div className="relative w-full h-full grid grid-cols-1 lg:grid-cols-2 bg-black">
      {/* Center 50/50 split hairline */}
      <div
        className="hidden lg:block absolute top-0 bottom-0 left-1/2 w-px bg-white/[0.07] pointer-events-none z-20"
        aria-hidden="true"
      />

      {/* Visual 50% Side */}
      <div
        className={`relative flex items-center justify-center p-5 sm:p-8 lg:p-12 xl:p-16 pt-8 lg:pt-20 bg-zinc-950/75 ${
          swapSides ? 'lg:order-2' : 'lg:order-1'
        }`}
        style={{ perspective: 1400 }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.065) 0%, transparent 66%)',
          }}
          aria-hidden="true"
        />

        <div className="w-full max-w-[740px] relative z-10">
          {isSandboxActive ? (
            <div className="w-full">{renderProductionSandbox(project.id)}</div>
          ) : (
            <motion.div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={handleStageLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="group relative rounded-2xl shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)]"
            >
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                style={{
                  background: useTransform(
                    [glareX, glareY],
                    ([x, y]) =>
                      `radial-gradient(500px circle at ${x} ${y}, rgba(255,255,255,0.12), transparent 62%)`
                  ),
                }}
                aria-hidden="true"
              />
              <div style={{ transform: 'translateZ(20px)' }}>
                <ProjectVisualFrame
                  title={project.title}
                  image={project.image}
                  liveUrl={project.liveUrl}
                  tech={project.tech}
                  projectId={project.id}
                  platform={project.platform}
                  domainLabel={project.domain}
                  size="cinematic"
                  showHoverHint={false}
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Description 50% Side */}
      <div
        className={`flex items-center justify-center p-6 sm:p-10 lg:p-14 xl:p-20 lg:pt-20 bg-black ${
          swapSides ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="w-full max-w-xl flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                {getProjectIcon(project.id)}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs md:text-sm text-zinc-200 font-medium">
                  <Building2 className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                  <span>{project.institution}</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
                  {project.location}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              PRODUCTION
            </div>
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl xl:text-5xl font-display font-bold text-white tracking-tight leading-[1.08]">
              {project.title}
            </h3>
            <p className="text-sm md:text-base text-zinc-400 mt-1.5">{project.tagline}</p>
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/10">
              <button
                type="button"
                onClick={() => onToggleSandbox(false)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  !isSandboxActive
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Showcase
              </button>
              <button
                type="button"
                onClick={() => onToggleSandbox(true)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                  isSandboxActive
                    ? 'bg-emerald-400 text-black font-semibold'
                    : 'text-emerald-400 hover:bg-emerald-500/10'
                }`}
              >
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Live Sandbox</span>
              </button>
            </div>

            {isCustomDomain && (
              <a
                href={validatedLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white text-xs font-mono transition-all"
              >
                <Globe className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>{project.domain}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
              </a>
            )}
          </div>

          <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light line-clamp-3">
            {project.description}
          </p>

          <div className="space-y-2">
            {project.highlights.slice(0, 3).map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-300">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 py-3 px-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
            {project.stats.map((stat, sIdx) => (
              <div key={sIdx} className="flex flex-col">
                <span className="text-[10px] uppercase font-mono text-zinc-500">{stat.label}</span>
                <span
                  className="text-xs font-medium text-zinc-200 mt-0.5 truncate"
                  title={stat.value}
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-white/5 text-zinc-400 border border-white/5"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={validatedLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs md:text-sm font-semibold hover:bg-zinc-200 transition-all duration-300 shrink-0"
            >
              <span>{isCustomDomain ? 'Launch Live App' : 'View Repository'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ScrollSlideLayerProps {
  project: ProductionProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isActiveSlide: boolean;
  isSandboxActive: boolean;
  onToggleSandbox: (open: boolean) => void;
}

// Slide timeline anchors inside [0..1] (with [0..0.09] expand & [0.91..1] contract)
const SLIDE_WINDOWS: Array<{ enterStart: number; enterEnd: number; exitStart: number; exitEnd: number }> = [
  { enterStart: 0.0, enterEnd: 0.0, exitStart: 0.22, exitEnd: 0.36 },
  { enterStart: 0.22, enterEnd: 0.36, exitStart: 0.47, exitEnd: 0.61 },
  { enterStart: 0.47, enterEnd: 0.61, exitStart: 0.72, exitEnd: 0.86 },
  { enterStart: 0.72, enterEnd: 0.86, exitStart: 1.0, exitEnd: 1.0 },
];

const ScrollSlideLayer: React.FC<ScrollSlideLayerProps> = ({
  project,
  index,
  total,
  progress,
  isActiveSlide,
  isSandboxActive,
  onToggleSandbox,
}) => {
  const win = SLIDE_WINDOWS[index] ?? SLIDE_WINDOWS[0];
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const y = useTransform(
    progress,
    isFirst
      ? [0, win.exitStart, win.exitEnd]
      : isLast
        ? [win.enterStart, win.enterEnd, 1]
        : [win.enterStart, win.enterEnd, win.exitStart, win.exitEnd],
    isFirst
      ? ['0%', '0%', '-6%']
      : isLast
        ? ['100%', '0%', '0%']
        : ['100%', '0%', '0%', '-6%']
  );

  const scale = useTransform(
    progress,
    isFirst
      ? [0, win.exitStart, win.exitEnd]
      : isLast
        ? [win.enterStart, win.enterEnd, 1]
        : [win.enterStart, win.enterEnd, win.exitStart, win.exitEnd],
    isFirst
      ? [1, 1, 0.92]
      : isLast
        ? [0.98, 1, 1]
        : [0.98, 1, 1, 0.92]
  );

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, win.exitStart, win.exitEnd]
      : isLast
        ? [win.enterStart, win.enterStart + 0.04, win.enterEnd, 1]
        : [win.enterStart, win.enterStart + 0.04, win.exitStart, win.exitEnd],
    isFirst
      ? [1, 1, 0.15]
      : isLast
        ? [0, 1, 1, 1]
        : [0, 1, 1, 0.15]
  );

  return (
    <motion.article
      style={{
        y,
        scale,
        opacity,
        zIndex: 10 + index,
        transformOrigin: 'center center',
      }}
      className={`absolute inset-0 w-full h-full overflow-hidden will-change-transform ${
        isActiveSlide ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!isActiveSlide}
    >
      <SplitProjectContent
        project={project}
        index={index}
        total={total}
        isSandboxActive={isSandboxActive}
        onToggleSandbox={onToggleSandbox}
      />
    </motion.article>
  );
};

const SLIDE_JUMP_TARGETS = [0.14, 0.41, 0.66, 0.89];

const ProductionProjects: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sandboxOpen, setSandboxOpen] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.25,
  });

  // Cinematic transformation: inset rounded stage -> full 100vw x 100vh -> contracts back to normal
  const frameScale = useTransform(smoothProgress, [0, 0.09, 0.91, 1], [0.9, 1, 1, 0.9]);
  const frameRadius = useTransform(smoothProgress, [0, 0.09, 0.91, 1], [32, 0, 0, 32]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    let idx = 0;
    if (latest >= 0.78) idx = 3;
    else if (latest >= 0.54) idx = 2;
    else if (latest >= 0.29) idx = 1;
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetFraction = SLIDE_JUMP_TARGETS[idx] ?? 0.14;
    window.scrollTo({
      top: trackTop + scrollable * targetFraction,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="production"
      className="bg-black text-white relative w-full overflow-x-clip border-b border-white/5"
    >
      {/* Intro Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="pt-20 pb-10 px-6 md:px-12 max-w-6xl mx-auto md:text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs tracking-[0.2em] uppercase mb-5 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span>Real-World Deployments</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tight">
          Production Ready <span className="text-zinc-600">Projects</span>
        </h2>

        <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-lg font-light leading-relaxed">
          Scroll down to expand into full-screen cinema and glide through each live deployment.
        </p>
      </motion.div>

      {/* Desktop: Scroll-Driven Expand -> Full-Screen Alternating 50/50 Stack -> Contract Back to Normal */}
      <div ref={trackRef} className="hidden lg:block relative h-[440vh]">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <motion.div
            style={{
              scale: frameScale,
              borderRadius: frameRadius,
            }}
            className="relative w-full h-full overflow-hidden border border-white/15 bg-black shadow-[0_30px_120px_rgba(0,0,0,0.95)] will-change-transform"
          >
            {PRODUCTION_PROJECTS.map((project, index) => (
              <ScrollSlideLayer
                key={project.id}
                project={project}
                index={index}
                total={PRODUCTION_PROJECTS.length}
                progress={smoothProgress}
                isActiveSlide={index === activeIndex}
                isSandboxActive={Boolean(sandboxOpen[project.id])}
                onToggleSandbox={(open) =>
                  setSandboxOpen((prev) => ({ ...prev, [project.id]: open }))
                }
              />
            ))}

            {/* Bottom Floating Slide Switcher */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 border border-white/15 backdrop-blur-md">
              {PRODUCTION_PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  title={proj.title}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors ${
                    idx === activeIndex
                      ? 'bg-emerald-400 text-black font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')} · {proj.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile / Tablet Stacked View */}
      <div className="lg:hidden space-y-6 pb-16">
        {PRODUCTION_PROJECTS.map((project, idx) => (
          <div key={project.id} className="border-t border-white/10">
            <SplitProjectContent
              project={project}
              index={idx}
              total={PRODUCTION_PROJECTS.length}
              isSandboxActive={Boolean(sandboxOpen[project.id])}
              onToggleSandbox={(open) =>
                setSandboxOpen((prev) => ({ ...prev, [project.id]: open }))
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductionProjects;
