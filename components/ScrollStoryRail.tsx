import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SectionNode {
  id: string;
  code: string;
  label: string;
}

const STORY_SECTIONS: SectionNode[] = [
  { id: 'hero', code: '01', label: 'HERO' },
  { id: 'about', code: '02', label: 'ABOUT' },
  { id: 'production', code: '03', label: 'PROD' },
  { id: 'skills', code: '04', label: 'SKILLS' },
  { id: 'experience', code: '05', label: 'EXP' },
  { id: 'projects', code: '06', label: 'WORK' },
  { id: 'contact', code: '07', label: 'CONTACT' },
];

const ScrollStoryRail: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));

      const viewportMid = window.scrollY + window.innerHeight * 0.4;
      for (let i = STORY_SECTIONS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(STORY_SECTIONS[i].id);
        if (el && el.offsetTop <= viewportMid) {
          setActiveId(STORY_SECTIONS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-label="Section scroll timeline"
      className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-start gap-3"
    >
      <div className="relative flex flex-col gap-3 pl-3">
        {/* Background vertical rail */}
        <div className="absolute left-0 top-1 bottom-1 w-px bg-white/10" aria-hidden="true" />
        {/* Animated scroll progress rail */}
        <motion.div
          className="absolute left-0 top-1 w-px bg-emerald-400 origin-top"
          style={{ height: `${Math.round(progress * 100)}%`, maxHeight: 'calc(100% - 8px)' }}
          aria-hidden="true"
        />

        {STORY_SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              className="group flex items-center gap-2 text-[10px] font-mono tracking-wider transition-all"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full -ml-[15px] transition-all ${
                  isActive
                    ? 'bg-emerald-400 scale-125 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                    : 'bg-zinc-700 group-hover:bg-zinc-400'
                }`}
              />
              <span
                className={`transition-colors ${
                  isActive ? 'text-white font-semibold' : 'text-zinc-600 group-hover:text-zinc-300'
                }`}
              >
                {sec.code} // {sec.label}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};

export default ScrollStoryRail;
