import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Monitor,
  Smartphone,
  Globe,
  ArrowUpRight,
  Github,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Project } from '../types';
import { getDisplayHost, getSafeHttpUrl } from '../utils/security';
import ProjectVisualFrame from './ProjectVisualFrame';

interface ProjectShowcaseModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

type ViewportMode = 'desktop' | 'mobile' | 'live';

const ProjectShowcaseModal: React.FC<ProjectShowcaseModalProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
}) => {
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');

  useEffect(() => {
    setViewportMode(project?.platform === 'mobile' ? 'mobile' : 'desktop');
  }, [project?.id, project?.platform]);

  useEffect(() => {
    if (!project) return;
    const handleKeys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [project, onClose, onPrev, onNext]);

  const safeLiveUrl = project ? getSafeHttpUrl(project.liveLink) : '#';
  const safeSourceUrl = project?.sourceLink ? getSafeHttpUrl(project.sourceLink) : '#';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[125] flex items-center justify-center p-2.5 sm:p-6 bg-black/85 backdrop-blur-xl cursor-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} interactive case study`}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-zinc-950 border border-white/15 rounded-2xl sm:rounded-3xl shadow-[0_30px_120px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[92dvh]"
          >
            {/* Top Theatre Header */}
            <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-white/10 bg-black/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center justify-between gap-2 min-w-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono uppercase tracking-wider shrink-0">
                    {project.category}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-display font-bold text-white truncate">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project case study"
                  className="sm:hidden p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                {/* Device / Mode Switcher */}
                <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors ${
                      viewportMode === 'desktop'
                        ? 'bg-white text-black font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors ${
                      viewportMode === 'mobile'
                        ? 'bg-white text-black font-semibold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('live')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors ${
                      viewportMode === 'live'
                        ? 'bg-emerald-400 text-black font-semibold'
                        : 'text-emerald-400 hover:bg-emerald-500/10'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Live</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous project"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next project"
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project case study"
                    className="hidden sm:inline-flex p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Body Split */}
            <div className="flex-1 overflow-y-auto overscroll-contain grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 p-4 sm:p-5 md:p-7 ai-chat-scrollbar">
              {/* Visual Stage */}
              <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl bg-black/60 border border-white/10 p-4 min-h-[280px]">
                {viewportMode === 'desktop' && (
                  <div className="w-full">
                    <ProjectVisualFrame
                      title={project.title}
                      image={project.image}
                      liveUrl={project.liveLink}
                      tech={project.tech}
                      projectId={project.id}
                      platform={project.platform}
                      size="cinematic"
                      showHoverHint={false}
                    />
                  </div>
                )}

                {viewportMode === 'mobile' && (
                  <div className="w-full max-w-[300px] mx-auto">
                    <ProjectVisualFrame
                      title={project.title}
                      image={project.image}
                      liveUrl={project.liveLink}
                      tech={project.tech}
                      projectId={project.id}
                      platform="mobile"
                      size="cinematic"
                      showHoverHint={false}
                    />
                  </div>
                )}

                {viewportMode === 'live' && (
                  <div className="w-full space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 px-1">
                      <span className="flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        Live sandboxed viewport ({getDisplayHost(project.liveLink)})
                      </span>
                      <a
                        href={safeLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:underline"
                      >
                        Open full tab ↗
                      </a>
                    </div>
                    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-black">
                      <iframe
                        src={safeLiveUrl}
                        title={`${project.title} live preview`}
                        sandbox="allow-scripts allow-same-origin allow-forms"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Engineering Story & Specs */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {project.tagline && (
                    <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                      {project.tagline}
                    </p>
                  )}
                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                        Key Engineering Highlights
                      </div>
                      {project.highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                      Technology Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href={safeLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {safeSourceUrl !== '#' && (
                    <a
                      href={safeSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectShowcaseModal;
