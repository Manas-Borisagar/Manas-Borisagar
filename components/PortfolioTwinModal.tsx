import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Briefcase,
  Send,
  Volume2,
  VolumeX,
  X,
  Copy,
  Check,
  ArrowUpRight,
  Bot,
} from 'lucide-react';
import { usePortfolioUX } from '../context/PortfolioUXContext';
import {
  analyzeJobFit,
  askPortfolioTwin,
  FitAnalysisResult,
} from '../utils/twinEngine';
import { getSafeHttpUrl, sanitizeTextInput } from '../utils/security';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  highlights?: string[];
  followUps?: string[];
}

const JD_PRESETS: Array<{ label: string; text: string }> = [
  {
    label: 'Full Stack React/Node Intern',
    text: 'Looking for a Full Stack Developer Intern skilled in React, TypeScript, Tailwind CSS, Node.js, Express, REST APIs, and MongoDB or SQL. Bonus for shipping production web apps and strong DSA fundamentals.',
  },
  {
    label: 'Frontend TypeScript Engineer',
    text: 'Seeking a Frontend Engineer experienced in React, Next.js, TypeScript, performance optimization, Core Web Vitals, responsive UI design, and interactive animations.',
  },
  {
    label: 'Backend NestJS / API Dev',
    text: 'Hiring a Backend Developer proficient in Node.js, Express.js, NestJS, REST APIs, SQL/MongoDB databases, and scalable state architectures.',
  },
];

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: "Hi! I'm Manas's Engineering Twin. Ask me about Zorko Somu Cafe, Typing Speed Test App, GraphVerse, Placement Prep, or switch to Job-Fit Analyzer to score a role.",
    highlights: [
      '4 production deployments serving real users',
      'React, TypeScript, Next.js, Node.js, NestJS, Supabase',
    ],
    followUps: [
      'How did you build Zorko Somu Cafe?',
      'Tell me about GraphVerse',
      'Is Manas open for internships?',
    ],
  },
];

const PortfolioTwinModal: React.FC = () => {
  const { isTwinOpen, twinTab, openTwin, closeTwin } = usePortfolioUX();

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // JD Analyzer state
  const [jdInput, setJdInput] = useState(JD_PRESETS[0].text);
  const [fitResult, setFitResult] = useState<FitAnalysisResult>(() =>
    analyzeJobFit(JD_PRESETS[0].text)
  );
  const [copiedBrief, setCopiedBrief] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isTwinOpen && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isTwinOpen]);

  useEffect(() => {
    if (!isTwinOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeTwin();
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isTwinOpen, closeTwin]);

  const speakReply = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.04;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendQuestion = async (rawQuestion: string) => {
    const clean = sanitizeTextInput(rawQuestion, 400);
    if (!clean || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };
    setMessages((prev) => [...prev.slice(-14), userMsg]);
    setPrompt('');
    setIsLoading(true);

    const response = await askPortfolioTwin(clean);
    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: response.answer,
      highlights: response.highlights,
      followUps: response.suggestedFollowUps,
    };

    setMessages((prev) => [...prev.slice(-14), botMsg]);
    setIsLoading(false);
    speakReply(response.answer);
  };

  const handleAnalyzeFit = () => {
    const clean = sanitizeTextInput(jdInput, 3000);
    setFitResult(analyzeJobFit(clean));
  };

  const copyBrief = async () => {
    if (!fitResult.recruiterBrief) return;
    try {
      await navigator.clipboard.writeText(fitResult.recruiterBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <AnimatePresence>
      {isTwinOpen && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-md cursor-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeTwin}
          role="dialog"
          aria-modal="true"
          aria-label="Manas AI Twin and Recruiter Job-Fit Analyzer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-2xl sm:rounded-3xl shadow-[0_25px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90dvh]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-black/60 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Bot className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-display font-bold text-white flex items-center gap-2">
                    Manas Engineering Twin
                    {isSpeaking && (
                      <span className="inline-flex items-end gap-0.5 h-3" aria-label="Speaking audio">
                        {[1, 2, 3, 4].map((bar) => (
                          <motion.span
                            key={bar}
                            className="w-0.5 bg-emerald-400 rounded-full"
                            animate={{ height: ['4px', '12px', '5px'] }}
                            transition={{
                              duration: 0.5,
                              repeat: Infinity,
                              delay: bar * 0.1,
                            }}
                          />
                        ))}
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] font-mono text-zinc-500">
                    Grounded in verified production &amp; project telemetry
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const next = !voiceEnabled;
                    setVoiceEnabled(next);
                    if (!next && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                      setIsSpeaking(false);
                    }
                  }}
                  aria-label={voiceEnabled ? 'Mute voice replies' : 'Enable voice replies'}
                  title={voiceEnabled ? 'Voice readout ON' : 'Voice readout OFF'}
                  className={`p-2 rounded-xl border transition-colors ${
                    voiceEnabled
                      ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={closeTwin}
                  aria-label="Close AI Twin Modal"
                  className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mode Switcher */}
            <div className="px-5 py-2.5 border-b border-white/10 bg-zinc-950 flex gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={twinTab === 'chat'}
                onClick={() => openTwin('chat')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                  twinTab === 'chat'
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ask Twin</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={twinTab === 'fit'}
                onClick={() => openTwin('fit')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                  twinTab === 'fit'
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Recruiter JD Fit Analyzer</span>
              </button>
            </div>

            {/* Tab Content */}
            {twinTab === 'chat' ? (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto p-5 space-y-4 ai-chat-scrollbar">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-white text-black font-medium'
                            : 'bg-zinc-900 border border-white/10 text-zinc-200'
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.highlights && msg.highlights.length > 0 && (
                          <ul className="mt-2.5 space-y-1 border-t border-white/10 pt-2 text-xs text-zinc-400">
                            {msg.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-1.5">
                                <span className="text-emerald-400">•</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {msg.role === 'assistant' && msg.followUps && msg.followUps.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {msg.followUps.map((q) => (
                            <button
                              key={q}
                              type="button"
                              onClick={() => void handleSendQuestion(q)}
                              className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-300 transition-colors"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="text-xs font-mono text-zinc-500 animate-pulse">
                      Synthesizing portfolio telemetry...
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleSendQuestion(prompt);
                  }}
                  className="p-4 border-t border-white/10 bg-black/70 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask about Zorko, GraphVerse, React/Node skills, or availability..."
                    aria-label="Ask Manas Engineering Twin"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 cursor-text"
                    maxLength={400}
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    aria-label="Send question"
                    className="p-2.5 rounded-xl bg-white text-black hover:bg-zinc-200 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            ) : (
              /* Recruiter JD Fit Analyzer */
              <div className="flex-1 overflow-y-auto p-5 space-y-5 ai-chat-scrollbar">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Quick Role Presets
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      Instant deterministic scoring
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {JD_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setJdInput(preset.text);
                          setFitResult(analyzeJobFit(preset.text));
                        }}
                        className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-zinc-200 transition-colors"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="jd-analyzer-input" className="sr-only">
                    Paste Job Description
                  </label>
                  <textarea
                    id="jd-analyzer-input"
                    rows={4}
                    value={jdInput}
                    onChange={(e) => setJdInput(e.target.value)}
                    placeholder="Paste any Job Description here..."
                    maxLength={3000}
                    className="w-full p-3.5 rounded-2xl bg-black/70 border border-white/10 text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400/40 cursor-text"
                  />
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleAnalyzeFit}
                      className="px-4 py-2 rounded-xl bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
                    >
                      Analyze Fit
                    </button>
                  </div>
                </div>

                {fitResult.score > 0 && (
                  <div className="rounded-2xl bg-black/70 border border-white/10 p-4 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-mono uppercase text-zinc-500">
                          Calculated Fit Score
                        </div>
                        <div className="text-sm font-medium text-zinc-200 mt-0.5">
                          {fitResult.verdict}
                        </div>
                      </div>
                      <div className="text-3xl font-display font-bold text-emerald-400 shrink-0">
                        {fitResult.score}%
                      </div>
                    </div>

                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full bg-emerald-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${fitResult.score}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>

                    {fitResult.matchedSkills.length > 0 && (
                      <div>
                        <div className="text-[11px] font-mono uppercase text-zinc-500 mb-2">
                          Matched Capabilities
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {fitResult.matchedSkills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {fitResult.growthAreas.length > 0 && (
                      <div>
                        <div className="text-[11px] font-mono uppercase text-zinc-500 mb-2">
                          Ramp-Up / Secondary Tooling
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {fitResult.growthAreas.map((gap) => (
                            <span
                              key={gap}
                              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-400 text-xs font-mono"
                            >
                              {gap}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="text-[11px] font-mono uppercase text-zinc-500 mb-2">
                        Relevant Proof of Execution
                      </div>
                      <div className="space-y-2">
                        {fitResult.relevantProjects.map((proj) => (
                          <a
                            key={proj.title}
                            href={getSafeHttpUrl(proj.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-white/10 hover:border-white/25 transition-colors group"
                          >
                            <div className="min-w-0 pr-3">
                              <div className="text-xs font-semibold text-white flex items-center gap-2">
                                <span>{proj.title}</span>
                                {proj.isProduction && (
                                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                                    PROD
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-zinc-400 truncate mt-0.5">
                                {proj.reason}
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex justify-end">
                      <button
                        type="button"
                        onClick={() => void copyBrief()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-mono text-white transition-colors"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Brief Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy 30s Recruiter Brief</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PortfolioTwinModal;
