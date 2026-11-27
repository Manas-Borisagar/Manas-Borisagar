import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  ExternalLink,
  Copy,
  Check,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Globe,
} from 'lucide-react';
import { usePortfolioUX } from '../context/PortfolioUXContext';
import {
  EXPERIENCES,
  HERO_DATA,
  PRODUCTION_PROJECTS,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../constants';
import { getSafeHttpUrl, getDisplayHost } from '../utils/security';

const TOP_FEATURED_PROJECT_ID = 1; // Smart Attendance Tracker

const ResumeModal: React.FC = () => {
  const { isResumeOpen, closeResume } = usePortfolioUX();
  const [copied, setCopied] = useState(false);

  const fifthProject = PROJECTS.find((p) => p.id === TOP_FEATURED_PROJECT_ID);

  useEffect(() => {
    if (!isResumeOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeResume();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isResumeOpen, closeResume]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPlaintext = async () => {
    const selectedProjectsText = [
      ...PRODUCTION_PROJECTS.map(
        (p) => `${p.title} (${p.domain}) — ${p.tagline}\n- ${p.description}`
      ),
      ...(fifthProject
        ? [
            `${fifthProject.title} (${getDisplayHost(fifthProject.liveLink)}) [${fifthProject.tech.join(', ')}] — ${fifthProject.description}`,
          ]
        : []),
    ];

    const lines = [
      `${HERO_DATA.name} — Full Stack Developer`,
      'Rajkot, Gujarat, India | maanas.builds@gmail.com | +91 99982 47729',
      'Portfolio: https://resume-manas.netlify.app/ | GitHub: https://github.com/Manas-Borisagar',
      '',
      'EDUCATION',
      'B.Tech in Computer Science — Darshan University, Rajkot, Gujarat',
      '',
      'EXPERIENCE',
      ...EXPERIENCES.map(
        (exp) => `${exp.role} | ${exp.company} (${exp.duration})\n- ${exp.description}`
      ),
      '',
      'KEY PROJECTS',
      ...selectedProjectsText,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {isResumeOpen && (
        <motion.div
          className="resume-print-root fixed inset-0 z-[130] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-xl cursor-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeResume}
          role="dialog"
          aria-modal="true"
          aria-label="Manas Borisagar Resume"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="resume-modal-shell w-full max-w-4xl bg-zinc-950 border border-white/15 rounded-2xl sm:rounded-3xl shadow-[0_30px_120px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[92dvh]"
          >
            {/* Top Action Bar (hidden when printing) */}
            <div className="resume-no-print px-4 py-3 sm:px-6 sm:py-4 border-b border-white/10 bg-black/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div>
                <h2 className="text-sm sm:text-base font-display font-bold text-white">
                  Curriculum Vitae — Manas Borisagar
                </h2>
                <p className="text-[11px] font-mono text-zinc-400">
                  Focused 1-page ATS-ready A4 resume · 5 Flagship Projects
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyPlaintext()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-zinc-200 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy ATS Text</span>
                    </>
                  )}
                </button>
                <a
                  href="/Manas-Borisagar-Resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-zinc-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Full Page</span>
                </a>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-black hover:bg-zinc-200 text-xs font-semibold transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Save / Print PDF</span>
                </button>
                <button
                  type="button"
                  onClick={closeResume}
                  aria-label="Close Resume"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Clean A4 Paper Sheet */}
            <div className="resume-scroll-area flex-1 overflow-y-auto overscroll-contain p-3 sm:p-6 bg-zinc-900/60 ai-chat-scrollbar">
              <article className="resume-paper mx-auto max-w-[820px] bg-white text-slate-900 rounded-xl sm:rounded-2xl shadow-2xl p-6 sm:p-10 font-sans">
                {/* Resume Header */}
                <header className="border-b border-slate-200 pb-5 mb-5">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-slate-950">
                        {HERO_DATA.name}
                      </h1>
                      <p className="text-sm font-medium text-slate-600 mt-0.5">
                        Full Stack Developer · B.Tech Computer Science Student
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        Rajkot, Gujarat, India
                      </span>
                      <a
                        href="mailto:maanas.builds@gmail.com"
                        className="inline-flex items-center gap-1 hover:text-slate-950"
                      >
                        <Mail className="w-3 h-3 text-slate-400" />
                        maanas.builds@gmail.com
                      </a>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        +91 99982 47729
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[11px] font-medium text-slate-700">
                    <a
                      href="https://resume-manas.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Globe className="w-3 h-3 text-slate-500" />
                      resume-manas.netlify.app
                    </a>
                    <a
                      href="https://github.com/Manas-Borisagar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Github className="w-3 h-3 text-slate-500" />
                      github.com/Manas-Borisagar
                    </a>
                    <a
                      href="https://www.linkedin.com/in/manas-borisagar-202925321/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <Linkedin className="w-3 h-3 text-slate-500" />
                      linkedin.com/in/manas-borisagar-202925321
                    </a>
                  </div>
                </header>

                {/* Summary */}
                <section className="mb-5">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-1.5">
                    Profile Summary
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-700">
                    Detail-oriented B.Tech Computer Science student and Full Stack Developer with a strong foundation in Data Structures &amp; Algorithms and production engineering. Experienced in architecting and deploying live web and mobile platforms while mentoring university cohorts as a Web Designing Teaching Assistant.
                  </p>
                </section>

                {/* Technical Skills */}
                <section className="mb-5">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                    Technical Skills
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-slate-700">
                    {SKILL_CATEGORIES.map((cat) => (
                      <div key={cat.title}>
                        <span className="font-semibold text-slate-900">{cat.title}: </span>
                        <span>
                          {cat.skills.map((s) => s.name).join(', ')}
                          {cat.title === 'Frontend Development'
                            ? ', TypeScript, Tailwind CSS, Three.js'
                            : ''}
                          {cat.title === 'Databases' ? ', Supabase' : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Top 5 Flagship Projects */}
                <section className="mb-5">
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-3">
                    Key Projects
                  </h2>
                  <div className="space-y-3.5">
                    {PRODUCTION_PROJECTS.map((proj) => {
                      const safeUrl = getSafeHttpUrl(proj.liveUrl);
                      const isLiveDomain =
                        proj.liveUrl.startsWith('https://') && !proj.liveUrl.includes('github.com');
                      return (
                        <div key={proj.id} className="border-l-2 border-slate-300 pl-3.5">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <h3 className="text-xs sm:text-[13px] font-bold text-slate-950">
                                {proj.title}
                              </h3>
                              <span className="text-[11px] text-slate-500">— {proj.institution}</span>
                            </div>
                            {isLiveDomain && (
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] font-mono text-slate-600 hover:text-slate-950 underline"
                              >
                                {proj.domain}
                              </a>
                            )}
                          </div>
                          <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                            {proj.tagline} ·{' '}
                            <span className="font-normal text-slate-500">
                              {proj.tech.join(', ')}
                            </span>
                          </p>
                          <ul className="mt-1 space-y-0.5 text-[11.5px] text-slate-700 list-disc list-inside">
                            <li>{proj.description}</li>
                            <li>{proj.highlights[0]}</li>
                          </ul>
                        </div>
                      );
                    })}

                    {fifthProject && (
                      <div className="border-l-2 border-slate-300 pl-3.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="text-xs sm:text-[13px] font-bold text-slate-950">
                              {fifthProject.title}
                            </h3>
                            <span className="text-[11px] text-slate-500">
                              — Darshan University Faculty Tool
                            </span>
                          </div>
                          <a
                            href={getSafeHttpUrl(fifthProject.liveLink)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-mono text-slate-600 hover:text-slate-950 underline"
                          >
                            {getDisplayHost(fifthProject.liveLink)}
                          </a>
                        </div>
                        <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                          {fifthProject.tagline} ·{' '}
                          <span className="font-normal text-slate-500">
                            {fifthProject.tech.join(', ')}
                          </span>
                        </p>
                        <ul className="mt-1 space-y-0.5 text-[11.5px] text-slate-700 list-disc list-inside">
                          <li>{fifthProject.description}</li>
                          {fifthProject.highlights?.[0] && <li>{fifthProject.highlights[0]}</li>}
                        </ul>
                      </div>
                    )}
                  </div>
                </section>

                {/* Experience & Education */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 pt-3 border-t border-slate-200">
                  <section className="sm:col-span-8">
                    <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                      Experience
                    </h2>
                    <div className="space-y-2.5">
                      {EXPERIENCES.map((exp) => (
                        <div key={exp.role}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-xs font-bold text-slate-950">{exp.role}</h3>
                            <span className="text-[10.5px] font-mono text-slate-500">
                              {exp.duration}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600">
                            {exp.company} · {exp.location}
                          </div>
                          <p className="text-[11px] text-slate-700 leading-snug mt-0.5">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="sm:col-span-4">
                    <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                      Education
                    </h2>
                    <div>
                      <h3 className="text-xs font-bold text-slate-950">
                        B.Tech in Computer Science
                      </h3>
                      <p className="text-[11px] text-slate-600 mt-0.5">Darshan University</p>
                      <p className="text-[10.5px] font-mono text-slate-500 mt-0.5">
                        Rajkot, Gujarat
                      </p>
                      <p className="text-[11px] text-slate-700 mt-1.5 leading-snug">
                        Coursework: Data Structures, Algorithms, Web Engineering, DBMS.
                      </p>
                    </div>
                  </section>
                </div>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
