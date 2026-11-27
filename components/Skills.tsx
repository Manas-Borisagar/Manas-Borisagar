import React from 'react';
import Section from './Section';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../constants';
import { Code2, Database, Palette, Settings, Globe, Terminal } from 'lucide-react';
import MERNCard from './MERNCard';
import ArchitectureConstellation from './ArchitectureConstellation';

const MotionDiv = motion.div as any;

const categoryIcons: { [key: string]: React.ElementType } = {
  'Frontend Development': Code2,
  'Backend Development': Terminal,
  'Databases': Database,
  'Languages': Globe,
  'Tools & Concepts': Settings,
  'Design': Palette,
};

const Skills: React.FC = () => {
  return (
    <Section id="skills" className="bg-black text-white relative overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-500 text-xs tracking-[0.2em] uppercase mb-6">
            What I Work With
          </span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Technical <span className="text-zinc-600">Arsenal</span>
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto text-lg font-light">
            The tools and technologies I use to bring ideas to life.
          </p>
        </MotionDiv>

        {/* MERN Stack Interactive Card */}
        <MERNCard />

        {/* Interactive Stack Architecture Graph */}
        <ArchitectureConstellation />

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, catIndex) => {
            const Icon = categoryIcons[category.title] || Code2;

            return (
              <MotionDiv
                key={category.title}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="group relative"
              >
                <motion.div
                  className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 md:p-8 h-full relative overflow-hidden"
                  whileHover={{ borderColor: 'rgba(255,255,255,0.3)' }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Icon size={22} />
                    </motion.div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-white">{category.title}</h3>
                      <p className="text-xs text-zinc-500">{category.skills.length} technologies</p>
                    </div>
                  </div>

                  {/* Skills Tags - Using FontAwesome icons */}
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: catIndex * 0.1 + skillIndex * 0.03 }}
                        whileHover={{ scale: 1.08, y: -2 }}
                        className="flex items-center gap-2 bg-black/50 px-3 md:px-4 py-2 md:py-2.5 rounded-xl border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all cursor-default"
                      >
                        <i className={`${skill.iconClass} text-zinc-400`}></i>
                        <span className="text-xs md:text-sm text-zinc-300">{skill.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </MotionDiv>
            );
          })}
        </div>

        {/* Stats Row */}
        {/* <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {[
            { label: 'Years Experience', value: '2+' },
            { label: 'Projects Completed', value: '15+' },
            { label: 'Technologies', value: '20+' },
            { label: 'Happy Clients', value: '10+' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 md:p-6 bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-white/20 transition-colors"
              whileHover={{ y: -5 }}
            >
              <motion.span
                className="text-2xl md:text-4xl font-bold text-white block mb-1 md:mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                {stat.value}
              </motion.span>
              <span className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</span>
            </motion.div>
          ))}
        </MotionDiv> */}
      </div>
    </Section>
  );
};

export default Skills;