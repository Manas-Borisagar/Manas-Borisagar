// HERO DESIGN 3: "THE CINEMA" - Ultra Premium Cinematic with Film Grain & Letterbox
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { HERO_DATA, SOCIAL_LINKS } from '../constants';
import BackgroundEffect from './BackgroundEffect';

const HeroCinema: React.FC = () => {
    const [loadPhase, setLoadPhase] = useState(0);
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [time, setTime] = useState({ hours: '00', minutes: '00', seconds: '00' });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const smoothX = useSpring(mouseX, { stiffness: 30, damping: 20 });
    const smoothY = useSpring(mouseY, { stiffness: 30, damping: 20 });

    const { scrollY } = useScroll();
    const scale = useTransform(scrollY, [0, 300], [1, 0.95]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    // Update time
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime({
                hours: String(now.getHours()).padStart(2, '0'),
                minutes: String(now.getMinutes()).padStart(2, '0'),
                seconds: String(now.getSeconds()).padStart(2, '0'),
            });
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Mouse tracking
    useEffect(() => {
        const handleMouse = (e: MouseEvent) => {
            const x = (e.clientX - window.innerWidth / 2) / 30;
            const y = (e.clientY - window.innerHeight / 2) / 30;
            mouseX.set(x);
            mouseY.set(y);
        };
        window.addEventListener('mousemove', handleMouse);
        return () => window.removeEventListener('mousemove', handleMouse);
    }, []);

    // Load sequence
    useEffect(() => {
        setTimeout(() => setLoadPhase(1), 500);
        setTimeout(() => setLoadPhase(2), 1500);
        setTimeout(() => setLoadPhase(3), 2500);
    }, []);

    // Typewriter
    useEffect(() => {
        if (loadPhase < 3) return;
        const currentRole = HERO_DATA.roles[textIndex];
        const typeSpeed = isDeleting ? 30 : 60;

        const timer = setTimeout(() => {
            if (!isDeleting && displayText === currentRole) {
                setTimeout(() => setIsDeleting(true), 2500);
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

    const name = "MANAS";
    const subtitle = "BORISAGAR";

    return (
        <section id="hero" className="relative min-h-screen bg-black overflow-hidden">
            <BackgroundEffect />

            {/* Film grain overlay */}
            <div
                className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Cinematic letterbox */}
            <motion.div
                className="fixed top-0 left-0 right-0 bg-black z-40"
                initial={{ height: '50%' }}
                animate={{ height: loadPhase >= 1 ? '8%' : '50%' }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
                className="fixed bottom-0 left-0 right-0 bg-black z-40"
                initial={{ height: '50%' }}
                animate={{ height: loadPhase >= 1 ? '8%' : '50%' }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            />

            {/* Crosshair */}
            <div className="fixed inset-0 pointer-events-none z-30 flex items-center justify-center">
                <motion.div
                    className="relative"
                    initial={{ opacity: 0 }}
                    animate={loadPhase >= 2 ? { opacity: 0.15 } : {}}
                >
                    <div className="w-[150px] h-[1px] bg-white absolute top-1/2 left-1/2 -translate-x-1/2" />
                    <div className="w-[1px] h-[150px] bg-white absolute top-1/2 left-1/2 -translate-y-1/2" />
                    <div className="w-20 h-20 border border-white/30 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </motion.div>
            </div>

            {/* Time display - top right */}
            <motion.div
                className="fixed top-[12%] right-8 z-30 font-mono text-xs text-zinc-600"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 1 } : {}}
            >
                <div className="flex gap-1">
                    <span>{time.hours}</span>
                    <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }}>:</motion.span>
                    <span>{time.minutes}</span>
                    <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }}>:</motion.span>
                    <span>{time.seconds}</span>
                </div>
                <div className="text-[9px] mt-1 text-zinc-700">IST</div>
            </motion.div>

            {/* Location - top left */}
            <motion.div
                className="fixed top-[12%] left-8 z-30 font-mono text-xs text-zinc-600"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 1 } : {}}
            >
                <div>GUJARAT, INDIA</div>
                <div className="text-[9px] mt-1 text-zinc-700">23.0225° N, 72.5714° E</div>
            </motion.div>

            {/* Main content with parallax */}
            <motion.div
                style={{ scale, opacity, x: smoothX, y: smoothY }}
                className="relative z-20 min-h-screen flex flex-col items-center justify-center px-8"
            >
                {/* Name reveal with mask */}
                <div className="relative overflow-hidden">
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={loadPhase >= 2 ? { y: 0 } : {}}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-black tracking-tighter text-white leading-none">
                            {name.split('').map((letter, i) => (
                                <motion.span
                                    key={i}
                                    className="inline-block"
                                    initial={{ opacity: 0 }}
                                    animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    whileHover={{
                                        scale: 1.1,
                                        color: '#737373',
                                        transition: { duration: 0.2 }
                                    }}
                                >
                                    {letter}
                                </motion.span>
                            ))}
                        </h1>
                    </motion.div>
                </div>

                {/* Subtitle */}
                <motion.div
                    className="overflow-hidden mt-2"
                    initial={{ opacity: 0 }}
                    animate={loadPhase >= 2 ? { opacity: 1 } : {}}
                    transition={{ delay: 1 }}
                >
                    <motion.span
                        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extralight tracking-[0.5em] text-zinc-600 block"
                        initial={{ y: '100%' }}
                        animate={loadPhase >= 2 ? { y: 0 } : {}}
                        transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {subtitle}
                    </motion.span>
                </motion.div>

                {/* Horizontal line */}
                <motion.div
                    className="w-32 h-[1px] bg-zinc-700 my-10"
                    initial={{ scaleX: 0 }}
                    animate={loadPhase >= 3 ? { scaleX: 1 } : {}}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Role */}
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={loadPhase >= 3 ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 }}
                >
                    <span className="text-zinc-500 text-sm tracking-[0.2em]">
                        {displayText}
                        <motion.span
                            className="inline-block w-[2px] h-4 bg-white/50 ml-1 align-middle"
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity }}
                        />
                    </span>
                </motion.div>

                {/* CTA */}
                <motion.div
                    className="flex gap-6 mt-12"
                    initial={{ opacity: 0 }}
                    animate={loadPhase >= 3 ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 }}
                >
                    <motion.a
                        href="#projects"
                        className="group relative overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                    >
                        <span className="block px-8 py-4 bg-white text-black text-xs tracking-[0.3em] uppercase font-medium relative z-10">
                            Explore
                        </span>
                        <motion.div
                            className="absolute inset-0 bg-zinc-300"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.4 }}
                        />
                    </motion.a>
                    <motion.a
                        href="#contact"
                        className="px-8 py-4 border border-white/20 text-white/60 text-xs tracking-[0.3em] uppercase hover:text-white hover:border-white/50 transition-all"
                        whileHover={{ scale: 1.02 }}
                    >
                        Connect
                    </motion.a>
                </motion.div>
            </motion.div>

            {/* Social - bottom center */}
            <motion.div
                className="fixed bottom-[12%] left-1/2 -translate-x-1/2 z-30 flex gap-8"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 3 ? { opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
            >
                {SOCIAL_LINKS.map((link, i) => (
                    <motion.a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-600 hover:text-white transition-colors duration-300"
                        whileHover={{ y: -3 }}
                    >
                        <i className={`${link.iconClass} text-lg`}></i>
                    </motion.a>
                ))}
            </motion.div>

            {/* Recording indicator */}
            <motion.div
                className="fixed top-[12%] left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 1 } : {}}
            >
                <motion.div
                    className="w-2 h-2 rounded-full bg-red-500"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-[10px] font-mono text-zinc-600 tracking-wider">REC</span>
            </motion.div>

            {/* Frame counter */}
            <motion.div
                className="fixed bottom-[12%] right-8 z-30 font-mono text-[10px] text-zinc-700"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
            >
                FPS: 60
            </motion.div>
            <motion.div
                className="fixed bottom-[12%] left-8 z-30 font-mono text-[10px] text-zinc-700"
                initial={{ opacity: 0 }}
                animate={loadPhase >= 2 ? { opacity: 0.5 } : {}}
            >
                SCENE: 01
            </motion.div>
        </section>
    );
};

export default HeroCinema;
