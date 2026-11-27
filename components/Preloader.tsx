import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
    onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
    const [phase, setPhase] = useState<'intro' | 'name' | 'tagline' | 'reveal' | 'done'>('intro');
    const [counter, setCounter] = useState(0);

    // Ultra smooth counter animation
    useEffect(() => {
        const duration = 2200;
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Luxurious easing
            const eased = 1 - Math.pow(1 - progress, 4);
            setCounter(Math.round(eased * 100));

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setTimeout(() => setPhase('name'), 300);
            }
        };

        requestAnimationFrame(animate);
    }, []);

    // Phase transitions - cinematic timing
    useEffect(() => {
        if (phase === 'name') {
            setTimeout(() => setPhase('tagline'), 900);
        }
        if (phase === 'tagline') {
            setTimeout(() => setPhase('reveal'), 1000);
        }
        if (phase === 'reveal') {
            setTimeout(() => {
                setPhase('done');
                onComplete();
            }, 1600);
        }
    }, [phase, onComplete]);

    // Matching Hero.tsx exactly: "Manas" with font-display font-black
    const nameLetters = 'Manas'.split('');

    const letterVariants = {
        hidden: {
            opacity: 0,
            y: 120,
            rotateX: -90,
            scale: 0.8
        },
        visible: (i: number) => ({
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            transition: {
                duration: 0.9,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1]
            }
        }),
        exit: (i: number) => ({
            opacity: 0,
            y: -80,
            scale: 1.1,
            transition: {
                duration: 0.6,
                delay: i * 0.04,
                ease: [0.7, 0, 0.3, 1]
            }
        })
    };

    return (
        <AnimatePresence mode="wait">
            {phase !== 'done' && (
                <motion.div
                    className="fixed inset-0 z-[9999] bg-black overflow-hidden"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Luxurious ambient glow */}
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 60%)'
                        }}
                        animate={{
                            opacity: [0.3, 0.6, 0.3],
                            scale: [1, 1.05, 1]
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    {/* Cinematic letterbox - top */}
                    <motion.div
                        className="absolute top-0 left-0 right-0 bg-black z-50"
                        initial={{ height: 0 }}
                        animate={{ height: '10vh' }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                    >
                        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
                    </motion.div>

                    {/* Cinematic letterbox - bottom */}
                    <motion.div
                        className="absolute bottom-0 left-0 right-0 bg-black z-50"
                        initial={{ height: 0 }}
                        animate={{ height: '10vh' }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                    >
                        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
                    </motion.div>

                    {/* Main content area */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <AnimatePresence mode="wait">

                            {/* PHASE 1: Luxurious Counter */}
                            {phase === 'intro' && (
                                <motion.div
                                    key="counter"
                                    className="relative flex flex-col items-center"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{
                                        opacity: 0,
                                        scale: 0.8,
                                        filter: 'blur(20px)',
                                        y: -30
                                    }}
                                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    {/* Elegant glow behind counter */}
                                    <motion.div
                                        className="absolute w-[300px] h-[300px] rounded-full"
                                        style={{
                                            background: 'radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)',
                                            filter: 'blur(40px)'
                                        }}
                                        animate={{
                                            scale: [1, 1.3, 1],
                                            opacity: [0.4, 0.8, 0.4]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                    />

                                    {/* Counter display */}
                                    <div className="relative">
                                        <motion.span
                                            className="text-[8rem] md:text-[12rem] font-display font-black text-white tracking-tighter leading-none tabular-nums"
                                            style={{
                                                textShadow: '0 0 100px rgba(255,255,255,0.1)'
                                            }}
                                        >
                                            {String(counter).padStart(2, '0')}
                                        </motion.span>

                                        {/* Percentage symbol */}
                                        <motion.span
                                            className="absolute -right-8 md:-right-12 top-4 md:top-8 text-2xl md:text-4xl text-zinc-600 font-light"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            %
                                        </motion.span>
                                    </div>

                                    {/* Loading text */}
                                    <motion.span
                                        className="mt-4 text-[10px] md:text-xs tracking-[0.5em] uppercase text-zinc-600"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        Loading Experience
                                    </motion.span>

                                    {/* Progress line */}
                                    <motion.div
                                        className="mt-8 w-32 md:w-48 h-[1px] bg-zinc-900 overflow-hidden"
                                    >
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-zinc-600 via-white to-zinc-600"
                                            style={{ width: `${counter}%` }}
                                            transition={{ ease: 'linear' }}
                                        />
                                    </motion.div>
                                </motion.div>
                            )}

                            {/* PHASE 2: Name Reveal - MATCHES HERO EXACTLY */}
                            {(phase === 'name' || phase === 'tagline') && (
                                <motion.div
                                    key="name"
                                    className="relative flex flex-col items-center"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {/* Ethereal glow */}
                                    <motion.div
                                        className="absolute w-[500px] h-[300px]"
                                        style={{
                                            background: 'radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 60%)',
                                            filter: 'blur(60px)'
                                        }}
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />

                                    {/* Name - MATCHING HERO TYPOGRAPHY EXACTLY */}
                                    <div
                                        className="overflow-hidden"
                                        style={{ perspective: '1000px' }}
                                    >
                                        <motion.h1
                                            className="text-6xl sm:text-7xl md:text-[9rem] lg:text-[12rem] font-display font-black tracking-tighter text-white leading-none flex justify-center"
                                        >
                                            {nameLetters.map((letter, i) => (
                                                <motion.span
                                                    key={i}
                                                    custom={i}
                                                    variants={letterVariants}
                                                    initial="hidden"
                                                    animate="visible"
                                                    className="inline-block"
                                                    style={{
                                                        transformStyle: 'preserve-3d',
                                                        textShadow: '0 0 80px rgba(255,255,255,0.15)'
                                                    }}
                                                >
                                                    {letter}
                                                </motion.span>
                                            ))}
                                        </motion.h1>
                                    </div>

                                    {/* Decorative line under name */}
                                    <motion.div
                                        className="w-16 md:w-24 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent mt-4 md:mt-6"
                                        initial={{ scaleX: 0, opacity: 0 }}
                                        animate={{ scaleX: 1, opacity: 1 }}
                                        transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                    />

                                    {/* Tagline with luxurious fade */}
                                    <AnimatePresence>
                                        {phase === 'tagline' && (
                                            <motion.div
                                                className="mt-6 md:mt-8 flex flex-col items-center"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                            >
                                                <span className="text-sm md:text-lg text-zinc-500 font-light tracking-wide">
                                                    Crafting Digital Experiences
                                                </span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* REVEAL ANIMATION - Luxurious diagonal wipe */}
                    {phase === 'reveal' && (
                        <>
                            {/* Top-left to bottom-right diagonal reveal */}
                            <motion.div
                                className="fixed inset-0 bg-black z-[60]"
                                initial={{
                                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
                                }}
                                animate={{
                                    clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)'
                                }}
                                transition={{
                                    duration: 1.4,
                                    ease: [0.76, 0, 0.24, 1],
                                }}
                            >
                                {/* Glowing edge */}
                                <motion.div
                                    className="absolute top-0 bottom-0 right-0 w-[3px]"
                                    style={{
                                        background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.5), transparent)'
                                    }}
                                />
                            </motion.div>

                            {/* Secondary subtle wipe for depth */}
                            <motion.div
                                className="fixed inset-0 z-[55]"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 50%)'
                                }}
                                initial={{ opacity: 1 }}
                                animate={{ opacity: 0 }}
                                transition={{ duration: 1.2, delay: 0.3 }}
                            />
                        </>
                    )}

                    {/* Elegant corner accents */}
                    <motion.div
                        className="absolute top-[12vh] left-6 md:left-10 z-40"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.4, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="w-10 h-[1px] bg-white/30" />
                        <div className="w-[1px] h-10 bg-white/30" />
                    </motion.div>

                    <motion.div
                        className="absolute top-[12vh] right-6 md:right-10 z-40"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.4, scale: 1 }}
                        transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="w-10 h-[1px] bg-white/30 ml-auto" />
                        <div className="w-[1px] h-10 bg-white/30 ml-auto" />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-[12vh] left-6 md:left-10 z-40"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.4, scale: 1 }}
                        transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="w-[1px] h-10 bg-white/30" />
                        <div className="w-10 h-[1px] bg-white/30" />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-[12vh] right-6 md:right-10 z-40"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 0.4, scale: 1 }}
                        transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="w-[1px] h-10 bg-white/30 ml-auto" />
                        <div className="w-10 h-[1px] bg-white/30 ml-auto" />
                    </motion.div>

                    {/* Bottom center branding */}
                    <motion.div
                        className="absolute bottom-[13vh] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-[1px] bg-zinc-800" />
                            <span className="text-[9px] tracking-[0.4em] uppercase text-zinc-700">
                                Portfolio
                            </span>
                            <div className="w-8 h-[1px] bg-zinc-800" />
                        </div>
                    </motion.div>

                    {/* Floating particles for luxury feel */}
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 rounded-full bg-white/10"
                            style={{
                                left: `${15 + i * 15}%`,
                                top: `${30 + (i % 3) * 20}%`
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                                opacity: [0, 0.5, 0],
                                scale: [0, 1, 0],
                                y: [0, -30, -60]
                            }}
                            transition={{
                                duration: 3,
                                delay: 0.5 + i * 0.3,
                                repeat: Infinity,
                                repeatDelay: 2
                            }}
                        />
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
