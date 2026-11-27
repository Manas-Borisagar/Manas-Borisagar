import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Database, Layers } from 'lucide-react';
import { getSafeHttpUrl } from '../utils/security';

interface TechNode {
  id: string;
  label: string;
  layer: 'Frontend' | 'Backend' | 'Data';
  projects: Array<{ name: string; url: string; badge: string }>;
}

const TECH_NODES: TechNode[] = [
  {
    id: 'react',
    label: 'React / Next.js',
    layer: 'Frontend',
    projects: [
      { name: 'Zorko Somu Cafe', url: 'https://zorko-somu.cafe', badge: 'PROD' },
      { name: 'Typing Speed Test App', url: 'https://typingspeedtestapp.com', badge: 'ASWDC' },
      { name: 'GraphVerse', url: '#production', badge: 'CANVAS' },
      { name: 'DriveNox', url: 'https://drivenox.netlify.app/', badge: 'APP' },
    ],
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    layer: 'Frontend',
    projects: [
      { name: 'Zorko Somu Cafe', url: 'https://zorko-somu.cafe', badge: 'PROD' },
      { name: 'Typing Speed Test App', url: 'https://typingspeedtestapp.com', badge: 'ASWDC' },
      { name: 'GraphVerse', url: '#production', badge: 'ALGO' },
    ],
  },
  {
    id: 'threejs',
    label: 'Three.js & Motion',
    layer: 'Frontend',
    projects: [
      { name: 'MG Microns Website', url: 'https://mgmicrons.com', badge: '3D' },
      { name: 'Manas Portfolio', url: '#hero', badge: 'UI' },
    ],
  },
  {
    id: 'node',
    label: 'Node.js / Express / NestJS',
    layer: 'Backend',
    projects: [
      { name: 'Zorko Somu Cafe', url: 'https://zorko-somu.cafe', badge: 'QUEUE' },
      { name: 'StackSync Engines', url: 'https://stacksync-official.pages.dev', badge: 'API' },
    ],
  },
  {
    id: 'data',
    label: 'MongoDB / SQL / Supabase',
    layer: 'Data',
    projects: [
      { name: 'Sahyog Apartment Mgmt', url: 'https://sahyog.pages.dev', badge: 'DB' },
      { name: 'Smart Attendance Tracker', url: 'https://du-attendance.pages.dev/', badge: 'APP' },
    ],
  },
];

const ArchitectureConstellation: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(TECH_NODES[0].id);
  const activeNode = TECH_NODES.find((n) => n.id === selectedId) ?? TECH_NODES[0];

  const layerIcon = (layer: TechNode['layer']) => {
    if (layer === 'Frontend') return <Layers className="w-3.5 h-3.5" aria-hidden="true" />;
    if (layer === 'Backend') return <Cpu className="w-3.5 h-3.5" aria-hidden="true" />;
    return <Database className="w-3.5 h-3.5" aria-hidden="true" />;
  };

  return (
    <div className="mb-12 rounded-3xl bg-zinc-950/80 border border-white/10 p-6 md:p-8 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400">
            Interactive Stack Map
          </span>
          <h3 className="text-xl md:text-2xl font-display font-bold text-white mt-1">
            Architecture Constellation
          </h3>
        </div>
        <p className="text-xs font-mono text-zinc-400">
          Select any node to trace live deployments powered by it
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Interactive Tech Nodes */}
        <div className="lg:col-span-5 space-y-2.5">
          {TECH_NODES.map((node) => {
            const isActive = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-all ${
                  isActive
                    ? 'bg-white text-black border-white shadow-[0_0_25px_rgba(255,255,255,0.12)]'
                    : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`p-1.5 rounded-lg ${
                      isActive ? 'bg-black text-white' : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    {layerIcon(node.layer)}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">{node.label}</div>
                    <div className={`text-[10px] font-mono ${isActive ? 'text-zinc-600' : 'text-zinc-500'}`}>
                      {node.layer} Layer
                    </div>
                  </div>
                </div>
                <span className={`text-[11px] font-mono ${isActive ? 'text-black' : 'text-emerald-400'}`}>
                  {node.projects.length} builds
                </span>
              </button>
            );
          })}
        </div>

        {/* Center: Animated Signal SVG Bridge */}
        <div className="hidden lg:flex lg:col-span-2 justify-center items-center">
          <svg viewBox="0 0 120 140" className="w-full h-36 overflow-visible" aria-hidden="true">
            {[25, 70, 115].map((yTarget, i) => (
              <g key={yTarget}>
                <path
                  d={`M 0 70 C 45 70, 75 ${yTarget}, 120 ${yTarget}`}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <motion.path
                  key={`${activeNode.id}-${i}`}
                  d={`M 0 70 C 45 70, 75 ${yTarget}, 120 ${yTarget}`}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Right: Connected Production & Featured Systems */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
            Systems Powered by {activeNode.label}
          </div>
          {activeNode.projects.map((proj, idx) => {
            const safeUrl = proj.url.startsWith('#') ? proj.url : getSafeHttpUrl(proj.url);
            const isExternal = !proj.url.startsWith('#');
            return (
              <motion.a
                key={`${activeNode.id}-${proj.name}`}
                href={safeUrl}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.06 }}
                className="flex items-center justify-between p-4 rounded-2xl bg-black/70 border border-white/10 hover:border-emerald-400/40 group transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono">
                    {proj.badge}
                  </span>
                  <span className="text-sm font-medium text-white group-hover:text-emerald-300 transition-colors">
                    {proj.name}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ArchitectureConstellation;
