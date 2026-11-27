import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const MERNCard: React.FC = () => {
    const [activeLetter, setActiveLetter] = useState<string | null>(null);
    const [isTouchDevice, setIsTouchDevice] = useState(false);

    // Detect touch device on mount
    useEffect(() => {
        setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    }, []);

    const mernStack = [
        {
            letter: 'M',
            name: 'MongoDB',
            color: '#00ED64',
            icon: 'fab fa-envira',
            description: 'NoSQL Database'
        },
        {
            letter: 'E',
            name: 'Express',
            color: '#6B7280',
            icon: 'fas fa-server',
            description: 'Backend Framework'
        },
        {
            letter: 'R',
            name: 'React',
            color: '#61DAFB',
            icon: 'fab fa-react',
            description: 'Frontend Library'
        },
        {
            letter: 'N',
            name: 'Node.js',
            color: '#68A063',
            icon: 'fab fa-node-js',
            description: 'Runtime Environment'
        }
    ];

    const isLetterActive = (letter: string) => activeLetter === letter;

    // Handle interaction - desktop uses hover, mobile uses tap toggle
    const handleTap = (letter: string) => {
        if (isTouchDevice) {
            setActiveLetter(prev => prev === letter ? null : letter);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mb-12"
        >
            <div className="relative bg-zinc-950/95 border border-white/10 rounded-3xl p-6 md:p-8 overflow-hidden">
                {/* Animated Background Gradient */}
                <motion.div
                    className="absolute inset-0 opacity-30 pointer-events-none"
                    animate={{
                        background: activeLetter
                            ? `radial-gradient(circle at 50% 50%, ${mernStack.find(s => s.letter === activeLetter)?.color}20 0%, transparent 70%)`
                            : 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 70%)'
                    }}
                    transition={{ duration: 0.5 }}
                />

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.02] pointer-events-none"
                    style={{
                        backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}
                />

                {/* Header */}
                <div className="relative z-10 mb-8 text-center">
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4"
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.span
                            className="w-2 h-2 rounded-full bg-emerald-400"
                            animate={{ opacity: [1, 0.4, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span className="text-xs tracking-[0.2em] uppercase text-zinc-400">Full Stack Expertise</span>
                    </motion.div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">MERN Stack Developer</h3>
                </div>

                {/* MERN Letters Grid */}
                <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {mernStack.map((tech, index) => (
                        <motion.div
                            key={tech.letter}
                            className="relative cursor-pointer"
                            // Desktop only: hover events
                            onHoverStart={() => !isTouchDevice && setActiveLetter(tech.letter)}
                            onHoverEnd={() => !isTouchDevice && setActiveLetter(null)}
                            // Mobile: tap to toggle
                            onClick={() => handleTap(tech.letter)}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                        >
                            <motion.div
                                className="relative bg-black/60 rounded-2xl p-6 border-2 overflow-hidden"
                                style={{
                                    borderColor: isLetterActive(tech.letter) ? tech.color : 'rgba(255,255,255,0.1)'
                                }}
                                animate={{
                                    y: isLetterActive(tech.letter) ? -8 : 0,
                                    scale: isLetterActive(tech.letter) ? 1.02 : 1,
                                    boxShadow: isLetterActive(tech.letter)
                                        ? `0 20px 40px -15px ${tech.color}40`
                                        : '0 0 0 0 transparent'
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                {/* Glow Effect */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl pointer-events-none"
                                    animate={{ opacity: isLetterActive(tech.letter) ? 1 : 0 }}
                                    style={{
                                        background: `radial-gradient(circle at center, ${tech.color}15 0%, transparent 70%)`
                                    }}
                                />

                                {/* Particles */}
                                {isLetterActive(tech.letter) && (
                                    <>
                                        {[...Array(6)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                className="absolute w-1 h-1 rounded-full pointer-events-none"
                                                style={{ backgroundColor: tech.color, left: '50%', top: '50%' }}
                                                animate={{
                                                    opacity: [0, 1, 0],
                                                    scale: [0, 1, 0],
                                                    x: [(Math.random() - 0.5) * 80],
                                                    y: [(Math.random() - 0.5) * 80]
                                                }}
                                                transition={{
                                                    duration: 1.2,
                                                    repeat: Infinity,
                                                    delay: i * 0.15
                                                }}
                                            />
                                        ))}
                                    </>
                                )}

                                {/* Letter Content */}
                                <div className="relative z-10 flex flex-col items-center gap-3">
                                    <motion.span
                                        className="text-5xl md:text-6xl font-black select-none"
                                        style={{
                                            color: isLetterActive(tech.letter) ? tech.color : '#ffffff',
                                            textShadow: isLetterActive(tech.letter) ? `0 0 30px ${tech.color}60` : 'none'
                                        }}
                                        animate={{
                                            scale: isLetterActive(tech.letter) ? [1, 1.1, 1.05] : 1,
                                            rotate: isLetterActive(tech.letter) ? [0, -5, 5, 0] : 0
                                        }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {tech.letter}
                                    </motion.span>

                                    <motion.i
                                        className={`${tech.icon} text-xl`}
                                        style={{ color: isLetterActive(tech.letter) ? tech.color : '#71717a' }}
                                        animate={{ rotate: isLetterActive(tech.letter) ? 360 : 0 }}
                                        transition={{ duration: 0.6 }}
                                    />

                                    <span className="text-xs font-medium text-zinc-400 tracking-wider uppercase select-none">
                                        {tech.name}
                                    </span>

                                    <motion.span
                                        className="text-[10px] text-zinc-500 absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap"
                                        animate={{
                                            opacity: isLetterActive(tech.letter) ? 1 : 0,
                                            y: isLetterActive(tech.letter) ? 0 : -10
                                        }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {tech.description}
                                    </motion.span>
                                </div>

                                {/* Corner Accents */}
                                <div
                                    className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 rounded-tr-md transition-all duration-300 pointer-events-none"
                                    style={{ borderColor: isLetterActive(tech.letter) ? tech.color : 'rgba(255,255,255,0.1)' }}
                                />
                                <div
                                    className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 rounded-bl-md transition-all duration-300 pointer-events-none"
                                    style={{ borderColor: isLetterActive(tech.letter) ? tech.color : 'rgba(255,255,255,0.1)' }}
                                />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Connection Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block">
                    <motion.line
                        x1="25%" y1="60%" x2="75%" y2="60%"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                        strokeDasharray="5,5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                    />
                </svg>

                {/* Bottom Tag */}
                <motion.div
                    className="relative z-10 mt-8 flex justify-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="flex items-center gap-4 text-xs text-zinc-600">
                        <span className="font-mono">{'<'}</span>
                        <span className="text-zinc-400">Building Modern Web Apps</span>
                        <span className="font-mono">{'/>'}</span>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default MERNCard;