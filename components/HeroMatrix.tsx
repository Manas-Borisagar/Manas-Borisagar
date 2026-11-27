// HERO DESIGN 2: "THE MATRIX" - Terminal/Hacker Style with Code Rain Effect
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { HERO_DATA, SOCIAL_LINKS } from '../constants';
import BackgroundEffect from './BackgroundEffect';

const HeroMatrix: React.FC = () => {
    const [loadPhase, setLoadPhase] = useState(0);
    const [terminalLines, setTerminalLines] = useState<string[]>([]);
    const [showCursor, setShowCursor] = useState(true);
    const [bootComplete, setBootComplete] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    // Matrix rain effect
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const chars = 'MANAS01アイウエオカキクケコ</>{}[]';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops: number[] = Array(Math.floor(columns)).fill(1);

        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 50);
        return () => clearInterval(interval);
    }, []);

    // Terminal boot sequence
    useEffect(() => {
        const bootSequence = [
            '> Initializing system...',
            '> Loading modules...',
            '> const developer = new Developer();',
            '> developer.name = "Manas Borisagar";',
            '> developer.skills = ["React", "Node.js", "TypeScript"];',
            '> developer.passion = "Building the web";',
            '> developer.status = "READY";',
            '> ',
            '> System initialized successfully.',
            '> Welcome.',
        ];

        let lineIndex = 0;
        setLoadPhase(1);

        const addLine = () => {
            if (lineIndex < bootSequence.length) {
                setTerminalLines(prev => [...prev, bootSequence[lineIndex]]);
                lineIndex++;
                setTimeout(addLine, 150 + Math.random() * 100);
            } else {
                setBootComplete(true);
                setTimeout(() => setLoadPhase(2), 500);
            }
        };

        setTimeout(addLine, 500);
    }, []);

    // Cursor blink
    useEffect(() => {
        const interval = setInterval(() => setShowCursor(v => !v), 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="hero" className="relative min-h-screen bg-black overflow-hidden">
            {/* Matrix rain canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none opacity-60"
            />

            {/* Terminal overlay */}
            <AnimatePresence>
                {loadPhase < 2 && (
                    <motion.div
                        className="fixed inset-0 bg-black/95 z-40 flex items-center justify-center p-8"
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="w-full max-w-3xl">
                            {/* Terminal window */}
                            <div className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden shadow-2xl">
                                {/* Terminal header */}
                                <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900/50 border-b border-zinc-800">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                    <span className="ml-4 text-xs text-zinc-600 font-mono">manas@portfolio ~ </span>
                                </div>

                                {/* Terminal content */}
                                <div className="p-6 font-mono text-sm h-80 overflow-hidden">
                                    {terminalLines.map((line, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`${line.includes('developer.') ? 'text-emerald-400' :
                                                    line.includes('const') ? 'text-purple-400' :
                                                        line.includes('READY') || line.includes('Welcome') ? 'text-white' :
                                                            'text-zinc-500'
                                                }`}
                                        >
                                            {line}
                                        </motion.div>
                                    ))}
                                    {!bootComplete && (
                                        <span className={`inline-block w-2 h-4 bg-emerald-400 ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8"
            >
                {/* Glitch name */}
                <motion.div
                    className="relative mb-8"
                    initial={{ opacity: 0 }}
                    animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    {/* Glitch layers */}
                    <motion.span
                        className="absolute inset-0 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-red-500/30"
                        animate={{ x: [-2, 2, -2], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 2 }}
                    >
                        MANAS
                    </motion.span>
                    <motion.span
                        className="absolute inset-0 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-cyan-500/30"
                        animate={{ x: [2, -2, 2], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 2, delay: 0.05 }}
                    >
                        MANAS
                    </motion.span>
                    <span className="relative text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white">
                        MANAS
                    </span>
                </motion.div>

                {/* Code block intro */}
                <motion.div
                    className="bg-zinc-950/80 border border-zinc-800 rounded-lg p-6 backdrop-blur-sm max-w-lg"
                    initial={{ opacity: 0, y: 30 }}
                    animate={loadPhase >= 2 ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 }}
                >
                    <div className="font-mono text-sm">
                        <span className="text-purple-400">const</span>
                        <span className="text-white"> developer</span>
                        <span className="text-zinc-500"> = </span>
                        <span className="text-zinc-500">{'{'}</span>
                        <div className="pl-4 mt-1">
                            <span className="text-cyan-400">name</span>
                            <span className="text-zinc-500">: </span>
                            <span className="text-emerald-400">"Manas Borisagar"</span>
                            <span className="text-zinc-500">,</span>
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">title</span>
                            <span className="text-zinc-500">: </span>
                            <span className="text-emerald-400">"Full Stack Developer"</span>
                            <span className="text-zinc-500">,</span>
                        </div>
                        <div className="pl-4">
                            <span className="text-cyan-400">status</span>
                            <span className="text-zinc-500">: </span>
                            <motion.span
                                className="text-green-400"
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                "AVAILABLE"
                            </motion.span>
                        </div>
                        <span className="text-zinc-500">{'}'}</span>
                        <span className="text-zinc-500">;</span>
                    </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                    className="flex gap-4 mt-10"
                    initial={{ opacity: 0 }}
                    animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6 }}
                >
                    <motion.a
                        href="#projects"
                        className="px-6 py-3 bg-emerald-500 text-black font-mono text-sm tracking-wider"
                        whileHover={{ scale: 1.05, backgroundColor: '#34d399' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {'>'} VIEW_PROJECTS
                    </motion.a>
                    <motion.a
                        href="#contact"
                        className="px-6 py-3 border border-emerald-500/50 text-emerald-500 font-mono text-sm tracking-wider hover:bg-emerald-500/10"
                        whileHover={{ scale: 1.05 }}
                    >
                        {'>'} CONTACT_ME
                    </motion.a>
                </motion.div>

                {/* Social with terminal style */}
                <motion.div
                    className="flex gap-6 mt-16"
                    initial={{ opacity: 0 }}
                    animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                >
                    {SOCIAL_LINKS.map((link) => (
                        <motion.a
                            key={link.platform}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-600 hover:text-emerald-400 font-mono text-xs transition-colors"
                            whileHover={{ y: -2 }}
                        >
                            [{link.platform.toUpperCase()}]
                        </motion.a>
                    ))}
                </motion.div>
            </motion.div>

            {/* Footer text */}
            <motion.div
                className="absolute bottom-8 left-8 font-mono text-[10px] text-zinc-700"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
            >
                system.uptime: 24/7
            </motion.div>
            <motion.div
                className="absolute bottom-8 right-8 font-mono text-[10px] text-zinc-700"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
            >
                version: 2.0.24
            </motion.div>
        </section>
    );
};

export default HeroMatrix;
