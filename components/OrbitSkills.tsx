import React from 'react';
import { motion } from 'framer-motion';

interface Skill {
    name: string;
    iconClass: string;
}

interface OrbitSkillsProps {
    skills: Skill[];
}

const OrbitSkills: React.FC<OrbitSkillsProps> = ({ skills }) => {
    // Distribute skills: Inner(5), Middle(10), Outer(Rest)
    const innerRadius = 100;
    const middleRadius = 220;
    const outerRadius = 340;

    const innerSkills = skills.slice(0, 5);
    const middleSkills = skills.slice(5, 15);
    const outerSkills = skills.slice(15);

    return (
        <div className="relative w-[800px] h-[800px] flex items-center justify-center mx-auto scale-75 md:scale-100">
            {/* Central Core - The White Star */}
            <div className="absolute z-10 w-24 h-24 bg-white rounded-full blur-[50px] opacity-20 animate-pulse" />
            <div className="absolute z-10 w-16 h-16 bg-black rounded-full border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <i className="fas fa-code text-2xl text-white"></i>
            </div>

            {/* Orbits */}
            <OrbitRing radius={innerRadius} duration={20} reverse>
                {innerSkills.map((skill, i) => (
                    <SkillItem key={skill.name} skill={skill} index={i} total={innerSkills.length} radius={innerRadius} />
                ))}
            </OrbitRing>

            <OrbitRing radius={middleRadius} duration={35}>
                {middleSkills.map((skill, i) => (
                    <SkillItem key={skill.name} skill={skill} index={i} total={middleSkills.length} radius={middleRadius} />
                ))}
            </OrbitRing>

            <OrbitRing radius={outerRadius} duration={50} reverse>
                {outerSkills.map((skill, i) => (
                    <SkillItem key={skill.name} skill={skill} index={i} total={outerSkills.length} radius={outerRadius} />
                ))}
            </OrbitRing>
        </div>
    );
};

const OrbitRing: React.FC<{ radius: number; duration: number; reverse?: boolean; children: React.ReactNode }> = ({ radius, duration, reverse, children }) => {
    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* The Ring Line - Very faint white */}
            <div
                className="absolute rounded-full border border-white/5"
                style={{ width: radius * 2, height: radius * 2 }}
            />
            <motion.div
                className="absolute w-full h-full"
                animate={{ rotate: reverse ? -360 : 360 }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
                {React.Children.map(children, (child) => {
                    if (React.isValidElement(child)) {
                        return React.cloneElement(child as React.ReactElement<any>, { reverse, duration });
                    }
                    return child;
                })}
            </motion.div>
        </div>
    );
};

const SkillItem: React.FC<{ skill: Skill; index: number; total: number; radius: number; reverse?: boolean; duration?: number }> = ({ skill, index, total, radius, reverse, duration }) => {
    const angle = (index / total) * 360;
    const radian = (angle * Math.PI) / 180;
    const x = Math.cos(radian) * radius;
    const y = Math.sin(radian) * radius;

    return (
        <div
            className="absolute top-1/2 left-1/2 pointer-events-auto"
            style={{
                transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
            }}
        >
            <motion.div
                className="group relative"
                whileHover={{ scale: 1.2 }}
                animate={{ rotate: reverse ? 360 : -360 }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
                {/* Icon Circle - Black with White Border on Hover */}
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black border border-white/10 flex items-center justify-center hover:border-white hover:bg-white hover:text-black hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 cursor-pointer">
                    <i className={`${skill.iconClass} text-xl md:text-2xl text-zinc-500 group-hover:text-black transition-colors duration-300`}></i>
                </div>

                {/* Tooltip */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-white text-black font-bold text-xs px-2 py-1 rounded pointer-events-none">
                    {skill.name}
                </div>
            </motion.div>
        </div>
    );
};

export default OrbitSkills;