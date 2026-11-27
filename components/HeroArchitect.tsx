// HERO DESIGN 1: "THE ARCHITECT" - Split-screen Asymmetric with 3D Text Extrusion
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { HERO_DATA, SOCIAL_LINKS } from '../constants';
import BackgroundEffect from './BackgroundEffect';

const HeroArchitect: React.FC = () => {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loadPhase, setLoadPhase] = useState(0);
    const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useSpring(useTransform(mouseY, [-300, 300], [5, -5]), { stiffness: 100, damping: 30 });
    const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-5, 5]), { stiffness: 100, damping: 30 });

    const { scrollY } = useScroll();
    const parallaxY = useTransform(scrollY, [0, 500], [0, 150]);
    const fadeOut = useTransform(scrollY, [0, 300], [1, 0]);

    useEffect(() => {
        const handleMouse = (e: MouseEvent) => {
            mouseX.set(e.clientX - window.innerWidth / 2);
            mouseY.set(e.clientY - window.innerHeight / 2);
        };
        window.addEventListener('mousemove', handleMouse);
        return () => window.removeEventListener('mousemove', handleMouse);
    }, []);

    useEffect(() => {
        setTimeout(() => setLoadPhase(1), 100);
        setTimeout(() => setLoadPhase(2), 800);
    }, []);

    useEffect(() => {
        if (loadPhase < 2) return;
        const currentRole = HERO_DATA.roles[textIndex];
        const typeSpeed = isDeleting ? 30 : 60;

        const timer = setTimeout(() => {
            if (!isDeleting && displayText === currentRole) {
                setTimeout(() => setIsDeleting(true), 2000);
            } else if (isDeleting && displayText === '') {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % HERO_DATA.roles.length);
            } else {
                setDisplayText(isDeleting
                    ? currentRole.substring(0, displayText.length - 1)
                    : currentRole.substring(0, displayText.length + 1));
            }
        }, typeSpeed);
        return () => clearTimeout(timer);
    }, [displayText, isDeleting, textIndex, loadPhase]);

    const firstName = "MANAS".split('');
    const lastName = "BORISAGAR".split('');

    return (
        <section id="hero" className="relative min-h-screen bg-black overflow-hidden">
            <BackgroundEffect />

            {/* Initial reveal */}
            <AnimatePresence>
                {loadPhase === 0 && (
                    <motion.div
                        className="fixed inset-0 bg-black z-50"
                        exit={{ clipPath: 'circle(0% at 50% 50%)' }}
                        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
                    />
                )}
            </AnimatePresence>

            {/* Split layout grid */}
            <div className="absolute inset-0 grid grid-cols-12 pointer-events-none z-0">
                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="border-l border-white/[0.02] h-full"
                        initial={{ scaleY: 0 }}
                        animate={loadPhase >= 1 ? { scaleY: 1 } : {}}
                        transition={{ duration: 1.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'top' }}
                    />
                ))}
            </div>

            <motion.div style={{ y: parallaxY, opacity: fadeOut }} className="relative z-10 min-h-screen flex">
                {/* Left side - Name with 3D effect */}
                <div className="w-full lg:w-7/12 flex items-center justify-center lg:justify-end pr-0 lg:pr-12 py-20">
                    <motion.div
                        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                        className="relative"
                    >
                        {/* First name - massive with 3D layers */}
                        <div className="relative">
                            {/* Shadow layers for depth */}
                            {[...Array(5)].map((_, layer) => (
                                <motion.div
                                    key={layer}
                                    className="absolute inset-0 flex"
                                    style={{
                                        transform: `translateZ(${-layer * 8}px) translateY(${layer * 2}px)`,
                                        opacity: 0.15 - layer * 0.03
                                    }}
                                >
                                    {firstName.map((letter, i) => (
                                        <span
                                            key={i}
                                            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter text-white"
                                        >
                                            {letter}
                                        </span>
                                    ))}
                                </motion.div>
                            ))}

                            {/* Main text */}
                            <motion.div className="flex relative z-10">
                                {firstName.map((letter, i) => (
                                    <motion.span
                                        key={i}
                                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter text-white cursor-default"
                                        initial={{ opacity: 0, y: 100, rotateX: -90 }}
                                        animate={loadPhase >= 1 ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                                        transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                                        onMouseEnter={() => setHoveredLetter(i)}
                                        onMouseLeave={() => setHoveredLetter(null)}
                                        whileHover={{
                                            scale: 1.1,
                                            color: '#a3a3a3',
                                            textShadow: '0 0 40px rgba(255,255,255,0.5)'
                                        }}
                                        style={{
                                            transformStyle: 'preserve-3d',
                                            textShadow: hoveredLetter === i ? '0 0 60px rgba(255,255,255,0.3)' : 'none'
                                        }}
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </div>

                        {/* Last name - smaller, offset */}
                        <motion.div
                            className="flex mt-2 ml-1"
                            initial={{ opacity: 0, x: -50 }}
                            animate={loadPhase >= 1 ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        >
                            {lastName.map((letter, i) => (
                                <motion.span
                                    key={i}
                                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light tracking-[0.3em] text-zinc-600"
                                    initial={{ opacity: 0 }}
                                    animate={loadPhase >= 1 ? { opacity: 1 } : {}}
                                    transition={{ delay: 1 + i * 0.03 }}
                                    whileHover={{ color: '#ffffff' }}
                                >
                                    {letter}
                                </motion.span>
                            ))}
                        </motion.div>

                        {/* Decorative number */}
                        <motion.div
                            className="absolute -top-8 -left-8 text-[200px] font-black text-white/[0.02] pointer-events-none select-none hidden xl:block"
                            initial={{ opacity: 0 }}
                            animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                            transition={{ delay: 1.2 }}
                        >
                            01
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right side - Info panel */}
                <div className="hidden lg:flex w-5/12 items-center pl-12 border-l border-white/5">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={loadPhase >= 2 ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="max-w-md"
                    >
                        {/* Status */}
                        <motion.div className="flex items-center gap-3 mb-8">
                            <motion.div
                                className="w-2 h-2 rounded-full bg-emerald-400"
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <span className="text-xs tracking-[0.3em] uppercase text-zinc-600">Available for projects</span>
                        </motion.div>

                        {/* Role display */}
                        <div className="mb-8">
                            <span className="text-zinc-600 text-sm font-mono">{'// current_role'}</span>
                            <div className="mt-2 text-2xl text-white font-light">
                                {displayText}
                                <motion.span
                                    className="inline-block w-[2px] h-6 bg-emerald-400 ml-1"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <motion.p
                            className="text-zinc-500 text-sm leading-relaxed mb-10"
                            initial={{ opacity: 0 }}
                            animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                            transition={{ delay: 0.8 }}
                        >
                            Crafting exceptional digital experiences through clean code
                            and innovative design. Specializing in modern web technologies.
                        </motion.p>

                        {/* CTA */}
                        <div className="flex gap-4">
                            <motion.a
                                href="#projects"
                                className="group relative px-6 py-3 bg-white text-black text-xs tracking-[0.2em] uppercase font-medium overflow-hidden"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="relative z-10">View Projects</span>
                                <motion.div
                                    className="absolute inset-0 bg-zinc-300"
                                    initial={{ x: '-100%' }}
                                    whileHover={{ x: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.a>
                            <motion.a
                                href="#contact"
                                className="px-6 py-3 border border-zinc-800 text-zinc-500 text-xs tracking-[0.2em] uppercase hover:border-zinc-600 hover:text-white transition-all"
                                whileHover={{ scale: 1.02 }}
                            >
                                Contact
                            </motion.a>
                        </div>

                        {/* Social */}
                        <motion.div
                            className="flex gap-5 mt-12"
                            initial={{ opacity: 0 }}
                            animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                            transition={{ delay: 1 }}
                        >
                            {SOCIAL_LINKS.map((link, i) => (
                                <motion.a
                                    key={link.platform}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-700 hover:text-white transition-colors"
                                    whileHover={{ y: -3 }}
                                >
                                    <i className={`${link.iconClass} text-lg`}></i>
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                transition={{ delay: 1.5 }}
            >
                <span className="text-[9px] tracking-[0.4em] uppercase text-zinc-700">Scroll</span>
                <motion.div
                    className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"
                    animate={{ scaleY: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
            </motion.div>

            {/* Corner marks */}
            <motion.div
                className="absolute top-8 left-8 text-[9px] font-mono text-zinc-800"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
            >
                2024.12
            </motion.div>
            <motion.div
                className="absolute top-8 right-8 text-[9px] font-mono text-zinc-800"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
            >
                PORTFOLIO
            </motion.div>
        </section>
    );
};

export default HeroArchitect;
