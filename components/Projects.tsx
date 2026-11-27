import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  LayoutGrid,
  Layers,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project, ProjectCategory } from '../types';
import { getSafeHttpUrl } from '../utils/security';
import ProjectVisualFrame from './ProjectVisualFrame';
import ProjectShowcaseModal from './ProjectShowcaseModal';
import { usePortfolioUX } from '../context/PortfolioUXContext';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack & DB', 'React & UI', 'Mobile & 3D'];

interface CinemaProjectCardProps {
  project: Project;
  index: number;
  isFocused: boolean;
  onInspect: (project: Project) => void;
  variant: 'cinema' | 'grid';
}

const CinemaProjectCard: React.FC<CinemaProjectCardProps> = ({
  project,
  index,
  isFocused,
  onInspect,
  variant,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 170, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 170, damping: 24 });
  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const safeLiveUrl = getSafeHttpUrl(project.liveLink);
  const safeSourceUrl = project.sourceLink ? getSafeHttpUrl(project.sourceLink) : '#';
  const isMobile = project.platform === 'mobile';

  const widthClass =
    variant === 'cinema'
      ? isMobile
        ? 'w-[78vw] sm:w-[340px] lg:w-[360px] shrink-0'
        : 'w-[86vw] sm:w-[540px] lg:w-[680px] shrink-0'
      : 'w-full h-full';

  return (
    <motion.div
      layout={variant === 'grid'}
      animate={
        variant === 'cinema'
          ? {
              scale: isFocused ? 1 : 0.94,
              opacity: isFocused ? 1 : 0.62,
            }
          : undefined
      }
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{ perspective: 1300 }}
      className={`group ${widthClass}`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`relative bg-zinc-950/90 border rounded-3xl overflow-hidden h-full flex flex-col transition-colors duration-300 shadow-[0_25px_70px_rgba(0,0,0,0.75)] ${
          variant === 'cinema' && isFocused
            ? 'border-emerald-400/45 shadow-[0_25px_80px_rgba(16,185,129,0.14)]'
            : 'border-white/10 hover:border-white/30'
        }`}
      >
        {/* Cursor Spotlight */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(420px circle at ${x} ${y}, rgba(255,255,255,0.09), transparent 65%)`
            ),
          }}
          aria-hidden="true"
        />

        {/* Large Visual Stage */}
        <div className="p-4 pb-0 relative z-10" style={{ transform: 'translateZ(18px)' }}>
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-2xl"
            aria-label={`Inspect ${project.title} case study`}
          >
            <ProjectVisualFrame
              title={project.title}
              image={project.image}
              liveUrl={project.liveLink}
              tech={project.tech}
              projectId={project.id}
              platform={project.platform}
              size={variant === 'cinema' ? 'cinematic' : 'grid'}
            />
          </button>
        </div>

        {/* Clean Project Footer Info */}
        <div className="p-5 md:p-6 flex-grow flex flex-col relative z-10">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
              {String(index + 1).padStart(2, '0')} // {project.category}
            </span>
            <div className="flex items-center gap-1.5">
              {safeSourceUrl !== '#' && (
                <a
                  href={safeSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Github size={14} />
                </a>
              )}
              <a
                href={safeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site`}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-left group/title focus:outline-none"
          >
            <h3 className="text-xl md:text-2xl font-display font-bold text-white group-hover/title:text-emerald-300 transition-colors">
              {project.title}
            </h3>
          </button>

          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mt-1.5 mb-4 flex-grow font-light line-clamp-2">
            {project.tagline ?? project.description}
          </p>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10 mt-auto">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-white/5 text-zinc-300 border border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-200 hover:text-emerald-400 transition-colors shrink-0"
            >
              <Maximize2 className="w-3 h-3" aria-hidden="true" />
              <span>Inspect</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const { setShowcaseOpen } = usePortfolioUX();
  const trackRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'cinema' | 'grid'>('cinema');
  const [mobileLayout, setMobileLayout] = useState<'vertical' | 'swipe'>('vertical');
  const [maxShift, setMaxShift] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [inspectedProject, setInspectedProject] = useState<Project | null>(null);

  useEffect(() => {
    setShowcaseOpen(inspectedProject !== null);
    return () => setShowcaseOpen(false);
  }, [inspectedProject, setShowcaseOpen]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Measure horizontal cinema rail width so scroll start/end align pixel-perfectly
  useEffect(() => {
    if (viewMode !== 'cinema') return;
    const measure = () => {
      if (!viewportRef.current || !railRef.current) return;
      const shift = Math.max(0, railRef.current.scrollWidth - viewportRef.current.clientWidth);
      setMaxShift(shift);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (railRef.current) ro.observe(railRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [viewMode, filteredProjects]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 32,
    mass: 0.2,
  });

  // Continuous 60fps horizontal glide linked directly to vertical scroll
  const railX = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (viewMode !== 'cinema' || filteredProjects.length === 0) return;
    const idx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(latest * (filteredProjects.length - 1)))
    );
    setFocusedIndex(idx);
  });

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    setFocusedIndex(0);
  };

  const scrollToProject = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(filteredProjects.length - 1, idx));
    setFocusedIndex(safeIdx);
    const track = trackRef.current;
    if (!track || window.innerWidth < 1024 || filteredProjects.length <= 1) return;
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const fraction = safeIdx / (filteredProjects.length - 1);
    window.scrollTo({
      top: trackTop + scrollable * fraction,
      behavior: 'smooth',
    });
  };

  const navigateModal = (dir: -1 | 1) => {
    if (!inspectedProject) return;
    const idx = filteredProjects.findIndex((p) => p.id === inspectedProject.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredProjects.length) % filteredProjects.length;
    setInspectedProject(filteredProjects[nextIdx]);
  };

  const runwayHeightVh = Math.max(220, filteredProjects.length * 42);

  return (
    <section
      id="projects"
      ref={trackRef}
      className="bg-black text-white relative overflow-x-clip"
    >
      {viewMode === 'cinema' ? (
        <>
          {/* Desktop: Continuous 60fps Scroll-Driven Horizontal Cinema */}
          <div
            className="hidden lg:block relative"
            style={{ height: `${runwayHeightVh}vh` }}
          >
            <div className="sticky top-0 h-screen flex flex-col justify-between pt-20 pb-5 overflow-hidden">
              {/* Top Header Bar */}
              <div className="w-full max-w-[1380px] mx-auto px-10 flex items-end justify-between gap-4 shrink-0">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-400 block mb-1">
                    Cinematic Scroll Showcase
                  </span>
                  <h2 className="text-3xl xl:text-4xl font-display font-bold tracking-tight">
                    Featured <span className="text-zinc-600">Projects</span>
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 p-1 rounded-2xl bg-zinc-950 border border-white/10">
                    {CATEGORIES.map((category) => {
                      const isActive = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => handleCategoryChange(category)}
                          className={`relative px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                            isActive ? 'text-black font-semibold' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="projectFilterPill"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 bg-white rounded-xl"
                            />
                          )}
                          <span className="relative z-10">{category}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-1 p-1 rounded-2xl bg-zinc-950 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setViewMode('cinema')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono bg-emerald-400 text-black font-semibold"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Cinema Rail</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-400 hover:text-white"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>All Grid</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Continuous Scrolling Horizontal Rail */}
              <div
                ref={viewportRef}
                className="relative flex-1 flex items-center overflow-hidden min-h-0 my-2"
              >
                <motion.div
                  ref={railRef}
                  style={{ x: railX }}
                  className="flex items-center gap-8 px-[12vw] will-change-transform"
                >
                  {filteredProjects.map((project, idx) => (
                    <CinemaProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      isFocused={idx === focusedIndex}
                      onInspect={setInspectedProject}
                      variant="cinema"
                    />
                  ))}
                </motion.div>
              </div>

              {/* Bottom Scrubber & Quick Jump Dock */}
              <div className="w-full max-w-[1380px] mx-auto px-10 flex items-center justify-between gap-4 shrink-0">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {filteredProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => scrollToProject(idx)}
                      title={proj.title}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all ${
                        idx === focusedIndex
                          ? 'bg-emerald-400 text-black font-bold'
                          : 'bg-white/5 text-zinc-500 hover:text-white border border-white/10'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-zinc-400 hidden xl:inline">
                    {filteredProjects[focusedIndex]?.title}
                  </span>
                  <div className="w-36 h-1 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-emerald-400 origin-left"
                      style={{ scaleX: smoothProgress }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToProject(focusedIndex - 1)}
                    disabled={focusedIndex === 0}
                    aria-label="Previous project"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white disabled:opacity-30 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToProject(focusedIndex + 1)}
                    disabled={focusedIndex === filteredProjects.length - 1}
                    aria-label="Next project"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white disabled:opacity-30 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile / Tablet Vertical Scroll Showcase (default) + Optional Swipe Deck */}
          <div className="lg:hidden py-16 px-4 sm:px-6">
            <div className="text-center mb-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-mono tracking-[0.2em] uppercase mb-4">
                Featured Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3">
                Featured <span className="text-zinc-600">Projects</span>
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 mb-4">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono ${
                    activeCategory === category
                      ? 'bg-white text-black font-semibold'
                      : 'bg-zinc-950 border border-white/10 text-zinc-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-1.5 mb-8">
              <button
                type="button"
                onClick={() => setMobileLayout('vertical')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono ${
                  mobileLayout === 'vertical'
                    ? 'bg-emerald-400 text-black font-semibold'
                    : 'bg-zinc-950 border border-white/10 text-zinc-300'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Scroll List ({filteredProjects.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileLayout('swipe')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono ${
                  mobileLayout === 'swipe'
                    ? 'bg-emerald-400 text-black font-semibold'
                    : 'bg-zinc-950 border border-white/10 text-zinc-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Swipe Cards</span>
              </button>
            </div>

            {mobileLayout === 'vertical' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <CinemaProjectCard
                      project={project}
                      index={idx}
                      isFocused={true}
                      onInspect={setInspectedProject}
                      variant="grid"
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <>
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar touch-pan-x">
                  {filteredProjects.map((project, idx) => (
                    <div key={project.id} className="snap-center">
                      <CinemaProjectCard
                        project={project}
                        index={idx}
                        isFocused={true}
                        onInspect={setInspectedProject}
                        variant="cinema"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-center text-[11px] font-mono text-zinc-500 mt-1">
                  Swipe cards horizontally or tap Inspect →
                </p>
              </>
            )}
          </div>
        </>
      ) : (
        /* Full Grid Mode */
        <div className="py-24 px-6 md:px-10 max-w-[1380px] mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 block mb-2">
                Full Archive
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">
                Featured <span className="text-zinc-600">Projects</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1 p-1 rounded-2xl bg-zinc-950 border border-white/10">
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      className={`relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                        isActive ? 'text-black font-semibold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="projectFilterPillGrid"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 bg-white rounded-xl"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 p-1 rounded-2xl bg-zinc-950 border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode('cinema')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-emerald-400 hover:bg-emerald-500/10"
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cinema Rail</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono bg-white text-black font-semibold"
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>All Grid</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <CinemaProjectCard
                key={project.id}
                project={project}
                index={index}
                isFocused={true}
                onInspect={setInspectedProject}
                variant="grid"
              />
            ))}
          </div>
        </div>
      )}

      {/* Case-Study Theatre Modal */}
      <ProjectShowcaseModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
        onPrev={() => navigateModal(-1)}
        onNext={() => navigateModal(1)}
      />
    </section>
  );
};

export default Projects;
