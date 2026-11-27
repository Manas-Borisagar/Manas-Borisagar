import React, { useState } from 'react';
import { AppPlatform } from '../types';
import { getDisplayHost } from '../utils/security';

interface ProjectVisualFrameProps {
  title: string;
  image?: string;
  liveUrl: string;
  tech: string[];
  projectId: number | string;
  platform?: AppPlatform;
  domainLabel?: string;
  showHoverHint?: boolean;
  size?: 'grid' | 'cinematic';
}

/**
 * Platform-aware visual frame:
 * - Web apps: widescreen 16:10 dark browser frame with full-bleed viewport.
 * - Mobile apps: clean vertical iPhone stage centered on a soft ambient pedestal.
 */
const ProjectVisualFrame: React.FC<ProjectVisualFrameProps> = ({
  title,
  image,
  liveUrl,
  tech,
  platform = 'web',
  domainLabel,
  showHoverHint = true,
  size = 'grid',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const host = domainLabel ?? getDisplayHost(liveUrl);
  const showImage = Boolean(image) && !imgFailed;

  if (platform === 'mobile') {
    const phoneWidthClass =
      size === 'cinematic' ? 'w-[235px] sm:w-[270px] xl:w-[295px]' : 'w-[168px] sm:w-[184px]';

    return (
      <div className="relative w-full py-7 px-6 rounded-2xl overflow-hidden bg-gradient-to-b from-zinc-900/50 via-black to-zinc-950 border border-white/10 group-hover:border-white/25 transition-colors flex items-center justify-center">
        {/* Subtle dot grid + soft radial spotlight */}
        <div
          className="absolute inset-0 opacity-[0.09] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
            backgroundSize: '18px 18px',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.12) 0%, rgba(255,255,255,0.03) 38%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        {/* True Vertical Mobile Portrait Frame */}
        <div
          className={`relative z-10 ${phoneWidthClass} aspect-[9/18] flex items-center justify-center`}
        >
          {showImage ? (
            <img
              src={image}
              alt={`${title} app interface`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.92)] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full rounded-[2rem] border border-white/15 bg-zinc-950 flex items-center justify-center text-xs font-mono text-zinc-500 p-4 text-center">
              {tech.join(' · ')}
            </div>
          )}
        </div>

        {showHoverHint && (
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/85 border border-white/15 text-[10px] font-mono text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-300 backdrop-blur-md z-20">
            Inspect ↗
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-950 border border-white/10 group-hover:border-white/25 transition-colors">
      {/* Minimal Browser Window Chrome */}
      <div className="h-7 px-3 bg-black/95 border-b border-white/10 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-rose-400/80 transition-colors" />
          <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-amber-400/80 transition-colors" />
          <span className="w-2 h-2 rounded-full bg-zinc-700 group-hover:bg-emerald-400/80 transition-colors" />
        </div>
        <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[180px]">{host}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
      </div>

      {/* Widescreen Web Viewport */}
      <div className="relative w-full h-[calc(100%-1.75rem)] overflow-hidden bg-zinc-950">
        {showImage ? (
          <>
            <img
              src={image}
              alt={`${title} application preview`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-500">
            {tech.join(' · ')}
          </div>
        )}

        {showHoverHint && (
          <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/85 border border-white/15 text-[10px] font-mono text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 md:translate-y-1 md:group-hover:translate-y-0 transition-all duration-300 backdrop-blur-md">
            Inspect ↗
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectVisualFrame;
