import React, { useState, useEffect, useRef } from 'react';
import Section from './Section';
import { CONTACT_CONFIG, SOCIAL_LINKS } from '../constants';
import { Send, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';

const MotionDiv = motion.div as any;

const Contact: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [time, setTime] = useState('');
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }));
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }));
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        // Get form values
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const subject = formData.get('subject') as string;
        const message = formData.get('message') as string;

        const { emailjsMain, emailjsAutoReply } = CONTACT_CONFIG;

        try {
            // 1. Send message TO YOU via Web3Forms
            formData.append("access_key", "7c9977be-22e0-46ed-9487-c9ff63b0f76c");

            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const resData = await res.json();
            
            if (!resData.success) {
                throw new Error("Web3Forms submission failed: " + resData.message);
            }

            // 2. Send auto-reply TO USER via EmailJS (AutoReply service)
            try {
                await emailjs.send(
                    emailjsAutoReply.serviceId,
                    emailjsAutoReply.templateId,
                    {
                        user_name: name,
                        email: email,
                        subject: subject,
                        message: message,
                        from_name: 'Manas Borisagar',
                    },
                    emailjsAutoReply.publicKey
                );
            } catch (replyError) {
                // Auto-reply failed silently
            }

            setIsSuccess(true);
            form.reset();
        } catch (error) {
            console.error('EmailJS error:', error);
            alert("Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };
    const inputVariants = {
        focus: { scale: 1.02, borderColor: 'rgba(255,255,255,0.5)' },
        blur: { scale: 1, borderColor: 'rgba(255,255,255,0.1)' }
    };

    return (
        <Section id="contact" className="min-h-screen flex flex-col justify-between bg-black text-white py-20 relative overflow-hidden">
            {/* Background pattern */}
            <div
                className="absolute inset-0 opacity-[0.02]"
                style={{
                    backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                    backgroundSize: '50px 50px'
                }}
            />

            <div className="max-w-5xl mx-auto w-full px-4 md:px-6 relative z-10">
                <MotionDiv
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-500 text-xs tracking-[0.2em] uppercase mb-6">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-6xl font-display font-bold mb-4 md:mb-6">
                        Let's Build Something <span className="text-zinc-600">Great</span>
                    </h2>
                    <p className="text-zinc-500 text-base md:text-lg font-light max-w-xl mx-auto">
                        Have a project in mind? Let's connect and create something amazing together.
                    </p>
                </MotionDiv>

                <div className="grid md:grid-cols-5 gap-6 md:gap-8 items-start">
                    {/* Contact Info - Takes 2 columns */}
                    <MotionDiv
                        className="md:col-span-2 space-y-4 md:space-y-6"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.div
                            className="p-5 md:p-6 bg-zinc-900/50 rounded-2xl border border-white/10 hover:border-white/20 transition-colors"
                            whileHover={{ y: -5 }}
                        >
                            <h3 className="text-base md:text-lg font-bold mb-4 text-white flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                Available for work
                            </h3>
                            <div className="space-y-4">
                                <motion.a
                                    href="mailto:maanas.builds@gmail.com"
                                    className="flex items-center gap-3 md:gap-4 text-zinc-400 hover:text-white transition-colors group"
                                    whileHover={{ x: 5 }}
                                >
                                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-white group-hover:text-black transition-all">
                                        <i className="fas fa-envelope text-sm"></i>
                                    </div>
                                    <span className="text-xs md:text-sm">maanas.builds@gmail.com</span>
                                </motion.a>
                                <div className="flex items-center gap-3 md:gap-4 text-zinc-400">
                                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5">
                                        <i className="fas fa-map-marker-alt text-sm"></i>
                                    </div>
                                    <div>
                                        <span className="text-xs md:text-sm block">Rajkot, India</span>
                                        <span className="text-[10px] md:text-xs text-zinc-600">{time} IST</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <div className="p-5 md:p-6 bg-zinc-900/50 rounded-2xl border border-white/10">
                            <h3 className="text-base md:text-lg font-bold mb-4 text-white">Connect with me</h3>
                            <div className="flex gap-3">
                                {SOCIAL_LINKS.map((link, i) => (
                                    <motion.a
                                        key={link.platform}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-black hover:bg-white transition-all duration-300"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        whileHover={{ y: -5, scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <i className={link.iconClass}></i>
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </MotionDiv>

                    {/* Form - Takes 3 columns */}
                    <MotionDiv
                        className="md:col-span-3"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.div
                            className="bg-zinc-900/50 p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/10 relative overflow-hidden"
                            whileHover={{ borderColor: 'rgba(255,255,255,0.2)' }}
                        >
                            {/* Animated corner accent */}
                            <motion.div
                                className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-white/5 rounded-bl-full"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />

                            <AnimatePresence mode="wait">
                                {isSuccess ? (
                                    <MotionDiv
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="flex flex-col items-center justify-center h-full min-h-[300px] md:min-h-[350px] text-center relative z-10"
                                    >
                                        <motion.div
                                            className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-full flex items-center justify-center mb-6 border border-white/20"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', delay: 0.2 }}
                                        >
                                            <CheckCircle size={40} className="text-white md:w-12 md:h-12" />
                                        </motion.div>
                                        <motion.h3
                                            className="text-2xl md:text-3xl font-bold text-white mb-2"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            Message Sent!
                                        </motion.h3>
                                        <motion.p
                                            className="text-zinc-500 mb-6 text-sm md:text-base"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.4 }}
                                        >
                                            Please check your Email for a response.
                                        </motion.p>
                                        <motion.button
                                            onClick={() => setIsSuccess(false)}
                                            className="text-sm text-white/70 hover:text-white transition-colors underline underline-offset-4"
                                            whileHover={{ scale: 1.05 }}
                                        >
                                            Send another message
                                        </motion.button>
                                    </MotionDiv>
                                ) : (
                                    <motion.form
                                        key="form"
                                        ref={formRef}
                                        onSubmit={handleSubmit}
                                        className="space-y-5 md:space-y-6 relative z-10"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
                                            <motion.div
                                                className="space-y-2"
                                                variants={inputVariants}
                                                animate={focusedField === 'name' ? 'focus' : 'blur'}
                                            >
                                                <label className="text-[10px] md:text-xs uppercase tracking-wider font-medium text-zinc-500 ml-1">Your Name</label>
                                                <motion.input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 md:px-5 py-3 md:py-4 text-white text-base focus:outline-none focus:border-white/50 transition-all placeholder:text-zinc-600"
                                                    placeholder="Your Name"
                                                    onFocus={() => setFocusedField('name')}
                                                    onBlur={() => setFocusedField(null)}
                                                    whileFocus={{ scale: 1.02 }}
                                                />
                                            </motion.div>
                                            <motion.div
                                                className="space-y-2"
                                                variants={inputVariants}
                                                animate={focusedField === 'email' ? 'focus' : 'blur'}
                                            >
                                                <label className="text-[10px] md:text-xs uppercase tracking-wider font-medium text-zinc-500 ml-1">Your Email</label>
                                                <motion.input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 md:px-5 py-3 md:py-4 text-white text-base focus:outline-none focus:border-white/50 transition-all placeholder:text-zinc-600"
                                                    placeholder="Your Email"
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField(null)}
                                                    whileFocus={{ scale: 1.02 }}
                                                />
                                            </motion.div>
                                        </div>

                                        <motion.div
                                            className="space-y-2"
                                            variants={inputVariants}
                                            animate={focusedField === 'subject' ? 'focus' : 'blur'}
                                        >
                                            <label className="text-[10px] md:text-xs uppercase tracking-wider font-medium text-zinc-500 ml-1">Subject</label>
                                            <motion.input
                                                type="text"
                                                name="subject"
                                                required
                                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 md:px-5 py-3 md:py-4 text-white text-base focus:outline-none focus:border-white/50 transition-all placeholder:text-zinc-600"
                                                placeholder="Subject"
                                                onFocus={() => setFocusedField('subject')}
                                                onBlur={() => setFocusedField(null)}
                                                whileFocus={{ scale: 1.02 }}
                                            />
                                        </motion.div>

                                        <motion.div
                                            className="space-y-2"
                                            variants={inputVariants}
                                            animate={focusedField === 'message' ? 'focus' : 'blur'}
                                        >
                                            <label className="text-[10px] md:text-xs uppercase tracking-wider font-medium text-zinc-500 ml-1">Message</label>
                                            <motion.textarea
                                                name="message"
                                                required
                                                rows={4}
                                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 md:px-5 py-3 md:py-4 text-white text-base focus:outline-none focus:border-white/50 transition-all resize-none placeholder:text-zinc-600"
                                                placeholder="Your Message..."
                                                onFocus={() => setFocusedField('message')}
                                                onBlur={() => setFocusedField(null)}
                                                whileFocus={{ scale: 1.02 }}
                                            />
                                        </motion.div>

                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-white text-black font-bold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            {/* Shine effect */}
                                            <motion.div
                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -skew-x-12"
                                                initial={{ x: '-100%' }}
                                                whileHover={{ x: '200%' }}
                                                transition={{ duration: 0.6 }}
                                            />

                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="animate-spin relative z-10" size={20} />
                                                    <span className="relative z-10">Sending...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span className="relative z-10">Send Message</span>
                                                    <Send size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </MotionDiv>
                </div>
            </div>

            <footer className="mt-16 md:mt-24 pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-zinc-600 gap-4 px-4 md:px-6 relative z-10">
                <p>&copy; {new Date().getFullYear()} Manas Borisagar. All rights reserved.</p>
                <div className="flex items-center gap-2 bg-zinc-900/50 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-white/5">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white animate-pulse"></div>
                    <span>Rajkot, India - {time}</span>
                </div>
            </footer>
        </Section>
    );
};

export default Contact;