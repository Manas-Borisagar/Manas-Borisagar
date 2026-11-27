import React, { useState } from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { Cpu, Zap, Layers, Github, Linkedin, ArrowUpRight } from 'lucide-react';

const MotionDiv = motion.div as any;

const StackSync: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const team = [
    {
      id: 'manas',
      name: 'Manas Borisagar',
      role: 'Founder & Chief Architect',
      bio: 'Envisioning high-scale distributed systems and translating complex business requirements into sleek, modular codebase architectures.',
      tags: ['System Architecture', 'Core Infrastructure', 'Performance Scaling', 'MERN Stack'],
      avatar: '/Manas-Photo.jpg',
      github: 'https://github.com/Manas-Borisagar',
      linkedin: 'https://www.linkedin.com/in/manas-borisagar-202925321/'
    },
    {
      id: 'rakshit',
      name: 'Rakshit',
      role: 'Founder & Technical Director',
      bio: 'Leading frontend interfaces, fluid user experience design, and creating robust microservices integration engines with a detail-oriented mindset.',
      tags: ['Product Design', 'API Integration', 'Cloud Services', 'UI Micro-Animations'],
      avatar: 'https://rakshit-codes.me/og-image.png', // Custom avatar image
      github: 'https://github.com/Manas-Borisagar', // Pointing to project or generic handles safely
      linkedin: 'https://www.linkedin.com/in/manas-borisagar-202925321/'
    }
  ];

  const pillars = [
    {
      icon: Cpu,
      title: 'Distributed Architecture',
      desc: 'We construct high-end backend engines engineered for speed, high concurrency, and zero downtime.',
      color: '#ffffff'
    },
    {
      icon: Zap,
      title: 'State-of-the-Art UX',
      desc: 'Building responsive interfaces that react in real-time, delivering a tactile and ultra-fluid feel.',
      color: '#a1a1aa'
    },
    {
      icon: Layers,
      title: 'Next-Gen Integrations',
      desc: 'Developing specialized synchronization algorithms for seamless offline-first workflows.',
      color: '#71717a'
    }
  ];

  return (
    <Section id="stacksync" className="bg-black text-white relative overflow-hidden border-y border-white/5 py-24">
      {/* Background visual grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Futuristic Background Blur Accent Orbs */}
      <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] bg-white/[0.015] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header Block */}
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 font-mono">Our Company</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tight">
            StackSync <span className="text-zinc-600">Innovations</span>
          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-light">
            An elite engineering laboratory specialized in constructing high-performance digital engines, microservices architectures, and next-generation UI solutions.
          </p>

          {/* Call to Action for Official Website */}
          <div className="mt-8 flex justify-center">
            <motion.a
              href="https://stacksync-official.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium text-xs tracking-wider uppercase hover:bg-zinc-200 transition-colors group shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              stacksync official Website
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.a>
          </div>
        </MotionDiv>

        {/* Core Pillars Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {pillars.map((pillar, index) => (
            <MotionDiv
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-zinc-900/30 backdrop-blur-xl border border-white/5 rounded-2xl p-6 md:p-8 h-full transition-all duration-300 group-hover:border-white/20 group-hover:bg-zinc-900/50">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <pillar.icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-zinc-200 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-light group-hover:text-zinc-400 transition-colors">
                  {pillar.desc}
                </p>
              </div>
            </MotionDiv>
          ))}
        </div>

        {/* Section Divider - Decorative Line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-16" />

        {/* Founders / Team Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono tracking-[0.2em] text-zinc-500 uppercase">
            [ Founders & Leadership ]
          </span>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <MotionDiv
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onHoverStart={() => setHoveredCard(member.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group relative h-full"
            >
              <motion.div
                className="bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between h-full transition-all duration-500"
                whileHover={{ y: -6, borderColor: 'rgba(255,255,255,0.25)' }}
                style={{
                  boxShadow: hoveredCard === member.id
                    ? '0 25px 50px -12px rgba(255,255,255,0.03)'
                    : '0 0 0 0 rgba(0,0,0,0)'
                }}
              >
                <div>
                  {/* Avatar Section */}
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/5 bg-black/80 mb-6 group/avatar">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover object-center grayscale group-hover/avatar:grayscale-0 transition-all duration-700 ease-out"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    ) : null}

                    {!member.avatar && (
                      /* Stylized Cybernetic Avatar Visual for Rakshit */
                      <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-zinc-950/90">
                        {/* Grid Background */}
                        <div
                          className="absolute inset-0 opacity-[0.05]"
                          style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                            backgroundSize: '16px 16px'
                          }}
                        />

                        {/* Tech Circle Rings */}
                        <motion.div
                          className="relative w-28 h-28 rounded-full border border-white/10 flex items-center justify-center"
                          animate={hoveredCard === member.id ? { rotate: 360 } : {}}
                          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                        >
                          {/* Inner Initials */}
                          <div className="absolute inset-[4px] rounded-full border border-dashed border-white/5 flex items-center justify-center">
                            <span className="font-display font-light text-4xl text-zinc-600 group-hover:text-white transition-colors duration-500">
                              R
                            </span>
                          </div>
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/40" />
                        </motion.div>

                        {/* Outer Glow Orb */}
                        <div className="absolute w-24 h-24 rounded-full bg-white/[0.01] blur-md pointer-events-none" />

                        {/* Decorative Coordinate Labels */}
                        <span className="absolute bottom-2 right-3 font-mono text-[8px] text-zinc-700 tracking-wider">
                          SYS_ACTIVE: TRUE
                        </span>
                        <span className="absolute top-2 left-3 font-mono text-[8px] text-zinc-700 tracking-wider">
                          REF_ID: #002_R
                        </span>
                      </div>
                    )}

                    {/* Corner Accent Decor */}
                    <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/20" />
                    <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/20" />
                    <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/20" />
                    <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/20" />
                  </div>

                  {/* Info Details */}
                  <div className="mb-6">
                    <span className="font-mono text-zinc-500 text-[10px] uppercase tracking-widest block mb-1">
                      {member.role}
                    </span>
                    <h4 className="text-xl font-bold text-white mb-3">
                      {member.name}
                    </h4>
                    <p className="text-sm text-zinc-400 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div>
                  {/* Competencies Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {member.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono bg-white/5 border border-white/5 text-zinc-400 px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Social Handles */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex gap-4">
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-white transition-colors"
                        aria-label={`${member.name} GitHub`}
                      >
                        <Github size={16} />
                      </a>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-500 hover:text-white transition-colors"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <Linkedin size={16} />
                      </a>
                    </div>

                    {member.id === 'manas' ? (
                      <a
                        href="#contact"
                        className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 font-medium group/btn"
                      >
                        Connect
                        <ArrowUpRight size={12} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="text-[10px] font-mono text-zinc-600">
                        PARTNER
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </MotionDiv>
          ))}
        </div>

      </div>
    </Section>
  );
};

export default StackSync;
