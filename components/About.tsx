import React from 'react';
import Section from './Section';
import { ABOUT_TEXT } from '../constants';
import { motion } from 'framer-motion';
import { Code2, Layers, Zap, Award } from 'lucide-react';

const MotionDiv = motion.div as any;

const About: React.FC = () => {
  const highlights = [
    { icon: Code2, label: 'Problem Solver', value: 'Focus' },
    { icon: Layers, label: 'Full Stack', value: 'Role' },
    { icon: Zap, label: 'Fast Learner', value: 'Trait' },
    { icon: Award, label: 'Quality First', value: 'Principle' },
  ];

  return (
    <Section id="about" className="relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">

        {/* Text Content */}
        <div className="lg:col-span-7 space-y-8">
          <MotionDiv
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-500 text-xs tracking-[0.2em] uppercase mb-6">
              Get To Know Me
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 md:mb-8 text-white">
              About <span className="text-zinc-600">Me</span>
            </h2>
            <div className="space-y-4 md:space-y-5 text-zinc-400 text-base md:text-lg leading-relaxed font-light">
              {ABOUT_TEXT.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </MotionDiv>

          {/* Highlights Grid - Fixed for mobile */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 mt-8 md:mt-10">
            {highlights.map((item, index) => (
              <MotionDiv
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <motion.div
                  className="p-4 md:p-5 bg-zinc-900/50 rounded-xl md:rounded-2xl border border-white/10 hover:border-white/25 transition-all group cursor-default h-full"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-white group-hover:text-black transition-all">
                      <item.icon size={16} className="md:w-[18px] md:h-[18px]" />
                    </div>
                  </div>
                  <span className="block text-base md:text-xl font-bold text-white mb-0.5 md:mb-1 leading-tight">{item.label}</span>
                  <span className="text-[10px] md:text-xs text-zinc-600 uppercase tracking-wider">{item.value}</span>
                </motion.div>
              </MotionDiv>
            ))}
          </div>
        </div>

        {/* Profile Image */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          <MotionDiv
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <motion.div
              className="rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 bg-zinc-900/50 aspect-[4/5] group relative"
              whileHover={{ borderColor: 'rgba(255,255,255,0.25)' }}
            >
              {/* Your Image with auto-hover animation */}
              <img
                src="/Manas-Photo.jpg"
                alt="Manas Borisagar"
                className="w-full h-full object-cover object-center auto-hover-image"
                onError={(e) => {
                  // Fallback if image doesn't exist - show placeholder
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />

              {/* Fallback placeholder if image fails to load */}
              <div className="hidden absolute inset-0 bg-black flex items-center justify-center overflow-hidden">
                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '32px 32px'
                  }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  className="relative"
                >
                  <div className="w-32 md:w-40 h-32 md:h-40 rounded-full border border-white/10 flex items-center justify-center">
                    <i className="fas fa-user text-5xl md:text-7xl text-zinc-800 group-hover:text-white transition-all duration-700"></i>
                  </div>
                  <div className="absolute inset-[-20px] rounded-full border border-white/5" />
                  <div className="absolute inset-[-40px] rounded-full border border-white/[0.03]" />
                </motion.div>
              </div>

              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

              {/* Bottom overlay */}
              <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 bg-gradient-to-t from-black via-black/90 to-transparent">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <div>
                    <p className="text-white font-display font-bold text-lg md:text-xl">Manas Borisagar</p>
                    <p className="text-zinc-500 text-xs md:text-sm">Available for work</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </MotionDiv>

          {/* Background accent - hidden on mobile */}
          <div className="hidden md:block absolute top-8 -right-8 w-full h-full border border-white/5 rounded-3xl -z-10 translate-x-4 translate-y-4" />
        </div>

      </div>
    </Section>
  );
};

export default About;