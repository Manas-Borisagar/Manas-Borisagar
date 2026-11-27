import React from 'react';
import Section from './Section';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EXPERIENCES } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const MotionDiv = motion.div as any;
const MotionSpan = motion.span as any;

const ExperienceItem: React.FC<{ exp: any; index: number }> = ({ exp, index }) => {
  const [roleHeading, ...roleSubParts] = exp.role.split(' - ');
  const roleSubtitle = roleSubParts.join(' - ') || exp.role;

  return (
    <div className={`relative w-full py-14 md:py-20 md:min-h-[50vh] flex flex-col justify-center ${index > 0 ? 'border-t border-white/5' : ''}`}>
      
      {/* Massive Background Typography for absolute uniqueness */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden flex justify-center pointer-events-none select-none z-0">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[15vw] md:text-[12vw] font-black text-transparent whitespace-nowrap"
          style={{ WebkitTextStroke: '2px rgba(255,255,255,0.03)' }}
        >
          {exp.company.toUpperCase()}
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Role & Meta (Container-less design) */}
        <div className="lg:col-span-5 relative">
          {/* Animated vertical accent line using GPU scaleY */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="absolute left-0 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-white via-white/20 to-transparent"
          />
          
          <div className="pl-6 md:pl-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-white text-black text-xs font-bold tracking-widest uppercase rounded-sm">
                  {exp.duration}
                </span>
                <span className="text-zinc-500 text-sm font-mono tracking-wider">{exp.location}</span>
              </div>
              
              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-[1.12] tracking-tight">
                {roleHeading}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">
                  {roleSubtitle}
                </span>
              </h3>
              
              <p className="text-lg md:text-xl text-zinc-400 font-light flex items-center gap-2 group cursor-pointer w-max">
                @ {exp.company}
                <ArrowUpRight size={18} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Description & Floating Skills */}
        <div className="lg:col-span-7 lg:pl-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Extremely oversized, elegant quote mark behind text */}
            <span className="absolute -top-16 -left-8 text-[8rem] text-white/[0.04] font-serif leading-none pointer-events-none">
              "
            </span>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-zinc-300 font-light leading-relaxed mb-10 relative z-10">
              {exp.description.split('.').map((sentence: string, i: number, arr: string[]) => {
                if (!sentence.trim()) return null;
                // Highlight specific keywords to make it pop
                const isHighlight = sentence.includes('HTML') || sentence.includes('Bootstrap');
                return (
                  <React.Fragment key={i}>
                    <span className={isHighlight ? "text-white font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" : "text-zinc-400"}>
                      {sentence.trim()}.
                    </span>
                    {i !== arr.length - 1 && " "}
                  </React.Fragment>
                );
              })}
            </p>

            {/* Unique Skill Tags - looking like tech specs instead of standard buttons */}
            {exp.skills && (
              <div className="flex flex-wrap gap-x-6 gap-y-4">
                {exp.skills.map((skill: string, sIndex: number) => (
                  <MotionSpan 
                    key={sIndex}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + (sIndex * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center gap-2 text-sm md:text-base font-mono text-zinc-500 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-white transition-colors duration-300" />
                    <span className="group-hover:text-white transition-colors duration-300">{skill}</span>
                  </MotionSpan>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const Experience: React.FC = () => {
  return (
    <Section id="experience" className="bg-black text-white relative border-y border-white/5 py-0 overflow-hidden">
      {/* Remove standard Header for a completely immersive, edge-to-edge feel */}
      
      {/* Decorative architectural grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 w-full h-[1px] top-1/4 bg-white/[0.02]" />
        <div className="absolute left-0 w-full h-[1px] top-2/4 bg-white/[0.02]" />
        <div className="absolute left-0 w-full h-[1px] top-3/4 bg-white/[0.02]" />
        
        <div className="absolute top-0 h-full w-[1px] left-1/4 bg-white/[0.02]" />
        <div className="absolute top-0 h-full w-[1px] left-2/4 bg-white/[0.02]" />
        <div className="absolute top-0 h-full w-[1px] left-3/4 bg-white/[0.02]" />
      </div>

      <div className="w-full flex justify-center py-8 opacity-40">
         <span className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-500">
            [ Phase 01: Mentorship ]
         </span>
      </div>

      <div className="flex flex-col w-full relative z-10">
        {EXPERIENCES.map((exp, index) => (
          <ExperienceItem key={index} exp={exp} index={index} />
        ))}
      </div>
      
      <div className="w-full flex justify-center py-8 border-t border-white/5 opacity-40">
         <span className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-500">
            [ End of Record ]
         </span>
      </div>
    </Section>
  );
};

export default Experience;
