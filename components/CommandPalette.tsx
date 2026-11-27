import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal as TerminalIcon,
  Layers,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  X,
  Command,
  Code2,
  Cpu,
  Briefcase,
  FileText,
} from 'lucide-react';
import { usePortfolioUX } from '../context/PortfolioUXContext';
import {
  EXPERIENCES,
  HERO_DATA,
  NAV_ITEMS,
  PRODUCTION_PROJECTS,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from '../constants';
import { getSafeHttpUrl, sanitizeTextInput } from '../utils/security';

interface CommandAction {
  id: string;
  label: string;
  subtitle: string;
  group: 'Actions' | 'Navigation' | 'Production' | 'Links';
  keywords: string[];
  icon: React.ReactNode;
  shortcut?: string;
  perform: () => void;
}

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const INITIAL_TERMINAL_LINES: TerminalLine[] = [
  { id: 'boot-1', type: 'accent', text: 'MANAS.OS v2.6 // Interactive Engineering Shell' },
  { id: 'boot-2', type: 'output', text: 'Type "help" to list commands, or try "whoami", "ping zorko", "cat resume.json".' },
];

const CommandPalette: React.FC = () => {
  const {
    isCommandOpen,
    commandMode,
    openCommandPalette,
    closeCommandPalette,
    isXRayMode,
    toggleXRayMode,
    openTwin,
    openResume,
  } = usePortfolioUX();

  const [activeMode, setActiveMode] = useState<'commands' | 'terminal'>(commandMode);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  // Terminal state
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>(INITIAL_TERMINAL_LINES);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveMode(commandMode);
  }, [commandMode, isCommandOpen]);

  useEffect(() => {
    if (!isCommandOpen) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => {
      if (activeMode === 'terminal') {
        terminalInputRef.current?.focus();
      } else {
        searchInputRef.current?.focus();
      }
    }, 40);
    return () => window.clearTimeout(timer);
  }, [isCommandOpen, activeMode]);

  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const jumpToSection = (href: string) => {
    closeCommandPalette();
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyTextSafe = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      window.setTimeout(() => setCopiedLabel(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'open-resume',
        label: 'View / Download Resume (PDF)',
        subtitle: 'Subtle ATS-ready resume featuring all production & engineering projects',
        group: 'Actions',
        keywords: ['resume', 'cv', 'pdf', 'print', 'download'],
        icon: <FileText className="w-4 h-4 text-emerald-400" />,
        perform: () => openResume(),
      },
      {
        id: 'toggle-xray',
        label: isXRayMode ? 'Disable Blueprint X-Ray Mode' : 'Enable Blueprint X-Ray Mode',
        subtitle: 'Inspect layout gridlines, component tags & live FPS HUD',
        group: 'Actions',
        keywords: ['xray', 'blueprint', 'wireframe', 'grid', 'debug', 'fps'],
        icon: <Layers className="w-4 h-4 text-emerald-400" />,
        shortcut: '⇧X',
        perform: () => {
          toggleXRayMode();
          closeCommandPalette();
        },
      },
      {
        id: 'open-twin-chat',
        label: 'Ask Manas’s AI Twin',
        subtitle: 'Interactive Q&A grounded in production systems, projects & experience',
        group: 'Actions',
        keywords: ['ai', 'twin', 'chat', 'ask', 'voice', 'gemini'],
        icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
        perform: () => openTwin('chat'),
      },
      {
        id: 'open-fit-analyzer',
        label: 'Run Recruiter Job-Fit Analyzer',
        subtitle: 'Paste a Job Description to score match & generate a recruiter brief',
        group: 'Actions',
        keywords: ['recruiter', 'jd', 'fit', 'hire', 'resume', 'job', 'match'],
        icon: <Briefcase className="w-4 h-4 text-zinc-200" />,
        perform: () => openTwin('fit'),
      },
      {
        id: 'switch-terminal',
        label: 'Open Developer Shell (> terminal)',
        subtitle: 'Run commands like whoami, ping zorko, cat resume.json',
        group: 'Actions',
        keywords: ['terminal', 'shell', 'cli', 'bash', 'console'],
        icon: <TerminalIcon className="w-4 h-4 text-zinc-200" />,
        shortcut: '>',
        perform: () => setActiveMode('terminal'),
      },
      {
        id: 'copy-github',
        label: copiedLabel === 'GitHub' ? 'Copied GitHub URL!' : 'Copy GitHub Profile URL',
        subtitle: 'github.com/Manas-Borisagar',
        group: 'Actions',
        keywords: ['copy', 'github', 'url', 'link'],
        icon: copiedLabel === 'GitHub' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-zinc-400" />,
        perform: () => {
          void copyTextSafe('https://github.com/Manas-Borisagar', 'GitHub');
        },
      },
      ...PRODUCTION_PROJECTS.map((prod) => ({
        id: `prod-${prod.id}`,
        label: `Inspect ${prod.title} Sandbox`,
        subtitle: `${prod.domain} — ${prod.institution}`,
        group: 'Production' as const,
        keywords: [prod.title.toLowerCase(), prod.domain, 'live', 'production', 'sandbox'],
        icon: <Cpu className="w-4 h-4 text-emerald-400" />,
        perform: () => jumpToSection('#production'),
      })),
      ...NAV_ITEMS.map((nav) => ({
        id: `nav-${nav.href}`,
        label: `Jump to ${nav.name}`,
        subtitle: `Scroll smoothly to ${nav.href}`,
        group: 'Navigation' as const,
        keywords: [nav.name.toLowerCase(), nav.href],
        icon: <ArrowRight className="w-4 h-4 text-zinc-400" />,
        perform: () => jumpToSection(nav.href),
      })),
      ...SOCIAL_LINKS.map((social) => ({
        id: `social-${social.platform}`,
        label: `Open ${social.platform}`,
        subtitle: social.url.replace(/^https?:\/\//, '').slice(0, 48),
        group: 'Links' as const,
        keywords: [social.platform.toLowerCase(), 'social', 'connect'],
        icon: <Code2 className="w-4 h-4 text-zinc-400" />,
        perform: () => {
          const safeUrl = getSafeHttpUrl(social.url);
          if (safeUrl !== '#') {
            window.open(safeUrl, '_blank', 'noopener,noreferrer');
          }
          closeCommandPalette();
        },
      })),
    ],
    [isXRayMode, copiedLabel, toggleXRayMode, closeCommandPalette, openTwin, openResume]
  );

  const filteredActions = useMemo(() => {
    const clean = sanitizeTextInput(query, 80).toLowerCase();
    if (!clean) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(clean) ||
        item.subtitle.toLowerCase().includes(clean) ||
        item.keywords.some((kw) => kw.includes(clean))
    );
  }, [query, actions]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredActions.length, query]);

  // Switch straight into terminal when user types ">"
  const handleSearchChange = (value: string) => {
    if (value === '>') {
      setActiveMode('terminal');
      setQuery('');
      return;
    }
    setQuery(value);
  };

  useEffect(() => {
    if (!isCommandOpen) return;
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCommandPalette();
        return;
      }
      if (activeMode === 'commands' && filteredActions.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredActions.length);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredActions.length) % filteredActions.length);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          filteredActions[selectedIndex]?.perform();
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, [isCommandOpen, activeMode, filteredActions, selectedIndex, closeCommandPalette]);

  const appendLines = (lines: Array<{ type: TerminalLine['type']; text: string }>) => {
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setTerminalHistory((prev) => [
      ...prev.slice(-40),
      ...lines.map((line, idx) => ({ id: `${stamp}-${idx}`, ...line })),
    ]);
  };

  const executeTerminalCommand = (rawCmd: string) => {
    const clean = sanitizeTextInput(rawCmd, 120);
    if (!clean) return;

    setCommandHistory((prev) => [clean, ...prev.slice(0, 19)]);
    setHistoryCursor(-1);
    appendLines([{ type: 'input', text: `visitor@manas.dev:~$ ${clean}` }]);

    const [cmd, ...args] = clean.toLowerCase().split(/\s+/);

    switch (cmd) {
      case 'help':
        appendLines([
          { type: 'accent', text: 'Available commands:' },
          { type: 'output', text: '  whoami           — Developer bio, university & current role' },
          { type: 'output', text: '  stack            — Full-stack technical arsenal' },
          { type: 'output', text: '  prod             — Live production deployments' },
          { type: 'output', text: '  projects         — Featured builds summary' },
          { type: 'output', text: '  ping zorko       — Simulated healthcheck for zorko-somu.cafe' },
          { type: 'output', text: '  cat resume.json  — Structured JSON profile snapshot' },
          { type: 'output', text: '  xray             — Toggle Blueprint X-Ray Mode' },
          { type: 'output', text: '  twin             — Launch AI Twin & Recruiter Fit Analyzer' },
          { type: 'output', text: '  clear            — Clear terminal buffer' },
        ]);
        break;
      case 'whoami':
        appendLines([
          { type: 'accent', text: `${HERO_DATA.name} // ${HERO_DATA.roles.join(' · ')}` },
          { type: 'output', text: `Role: ${EXPERIENCES[0].role} @ ${EXPERIENCES[0].company} (${EXPERIENCES[0].duration})` },
          { type: 'output', text: 'Focus: Full-Stack Web & Mobile Systems (React, TypeScript, Node.js)' },
          { type: 'output', text: 'Location: Rajkot, Gujarat (IST / UTC+5:30)' },
        ]);
        break;
      case 'stack':
        appendLines(
          SKILL_CATEGORIES.map((cat) => ({
            type: 'output' as const,
            text: `[${cat.title}] -> ${cat.skills.map((s) => s.name).join(', ')}`,
          }))
        );
        break;
      case 'prod':
        appendLines(
          PRODUCTION_PROJECTS.map((p) => ({
            type: 'accent' as const,
            text: `● LIVE  ${p.title} (${p.domain}) — ${p.institution}`,
          }))
        );
        break;
      case 'projects':
        appendLines(
          PROJECTS.map((p, idx) => ({
            type: 'output' as const,
            text: `${String(idx + 1).padStart(2, '0')}. ${p.title} [${p.tech.join(', ')}]`,
          }))
        );
        break;
      case 'ping':
        if (args[0] === 'zorko' || args[0] === 'zorko-somu.cafe') {
          appendLines([
            { type: 'output', text: 'PING zorko-somu.cafe: edge TLS handshake OK' },
            { type: 'accent', text: '200 OK · Darshan University Canteen Queue Engine ACTIVE · 0-queue mode' },
          ]);
        } else {
          appendLines([
            { type: 'accent', text: '200 OK · typingspeedtestapp.com & zorko-somu.cafe operational' },
          ]);
        }
        break;
      case 'cat':
        if (args[0] === 'resume.json') {
          const snapshot = JSON.stringify(
            {
              name: HERO_DATA.name,
              focus: 'Full Stack Engineering & Distributed Systems',
              production: PRODUCTION_PROJECTS.map((p) => p.domain),
              experience: EXPERIENCES[0].role,
              status: 'OPEN_TO_OPPORTUNITIES',
            },
            null,
            2
          );
          appendLines(snapshot.split('\n').map((line) => ({ type: 'output' as const, text: line })));
        } else {
          appendLines([{ type: 'error', text: `cat: ${args[0] ?? ''}: file not found. Try "cat resume.json"` }]);
        }
        break;
      case 'xray':
        toggleXRayMode();
        appendLines([
          { type: 'accent', text: `Blueprint X-Ray Mode ${!isXRayMode ? 'ENABLED' : 'DISABLED'}.` },
        ]);
        break;
      case 'twin':
        openTwin('chat');
        break;
      case 'clear':
        setTerminalHistory(INITIAL_TERMINAL_LINES);
        break;
      default:
        appendLines([
          { type: 'error', text: `command not found: ${cmd}. Type "help" for available commands.` },
        ]);
    }
    setTerminalInput('');
  };

  const handleTerminalKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeTerminalCommand(terminalInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const next = Math.min(historyCursor + 1, commandHistory.length - 1);
      setHistoryCursor(next);
      setTerminalInput(commandHistory[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setTerminalInput('');
      } else {
        const next = historyCursor - 1;
        setHistoryCursor(next);
        setTerminalInput(commandHistory[next] ?? '');
      }
    }
  };

  return (
    <AnimatePresence>
      {isCommandOpen && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center pt-[4dvh] sm:pt-[10vh] px-3 sm:px-4 bg-black/80 backdrop-blur-md cursor-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCommandPalette}
          role="dialog"
          aria-modal="true"
          aria-label="Developer Command Hub"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88dvh] flex flex-col bg-zinc-950/95 border border-white/15 rounded-2xl shadow-[0_25px_90px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Header Tabs */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/60">
              <div className="flex items-center gap-2" role="tablist" aria-label="Command Hub Mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeMode === 'commands'}
                  onClick={() => openCommandPalette('commands')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    activeMode === 'commands'
                      ? 'bg-white text-black font-semibold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Command className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Command Hub</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeMode === 'terminal'}
                  onClick={() => openCommandPalette('terminal')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    activeMode === 'terminal'
                      ? 'bg-white text-black font-semibold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <TerminalIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Shell</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-[11px] font-mono text-zinc-500">
                  ESC to close
                </span>
                <button
                  type="button"
                  onClick={closeCommandPalette}
                  aria-label="Close Command Hub"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {activeMode === 'commands' ? (
              <div>
                {/* Search Input */}
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                  <Search className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder='Search sections, actions, or type ">" for Shell...'
                    aria-label="Search commands"
                    className="w-full bg-transparent text-base sm:text-sm text-white placeholder-zinc-500 focus:outline-none font-sans cursor-text"
                    maxLength={80}
                  />
                </div>

                {/* Actions List */}
                <div className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2 space-y-1 ai-chat-scrollbar">
                  {filteredActions.length === 0 ? (
                    <div className="py-10 text-center text-sm text-zinc-500 font-mono">
                      No matching commands. Try switching to Shell!
                    </div>
                  ) : (
                    filteredActions.map((action, index) => {
                      const isActive = index === selectedIndex;
                      return (
                        <button
                          key={action.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={action.perform}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                            isActive ? 'bg-white/10 border border-white/15' : 'border border-transparent hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                              {action.icon}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-white truncate">{action.label}</div>
                              <div className="text-xs text-zinc-400 truncate">{action.subtitle}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 hidden sm:inline">
                              {action.group}
                            </span>
                            {action.shortcut && (
                              <kbd className="px-2 py-0.5 text-[10px] font-mono rounded bg-white/10 text-zinc-300 border border-white/10">
                                {action.shortcut}
                              </kbd>
                            )}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="px-4 py-2.5 border-t border-white/10 bg-black/50 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>↑↓ navigate · ↵ execute</span>
                  <span>Tip: Press ⇧X anytime for Blueprint X-Ray</span>
                </div>
              </div>
            ) : (
              /* Interactive Terminal Mode */
              <div className="flex flex-col">
                <div
                  ref={terminalScrollRef}
                  className="h-72 overflow-y-auto p-4 font-mono text-xs space-y-1.5 bg-black/70 ai-chat-scrollbar"
                >
                  {terminalHistory.map((line) => (
                    <pre
                      key={line.id}
                      className={`whitespace-pre-wrap break-words font-mono ${
                        line.type === 'input'
                          ? 'text-white font-semibold'
                          : line.type === 'accent'
                            ? 'text-emerald-400'
                            : line.type === 'error'
                              ? 'text-rose-400'
                              : 'text-zinc-400'
                      }`}
                    >
                      {line.text}
                    </pre>
                  ))}
                </div>

                {/* Quick Command Pills */}
                <div className="px-4 py-2 border-t border-white/10 bg-zinc-950 flex flex-wrap gap-1.5">
                  {['whoami', 'prod', 'ping zorko', 'cat resume.json', 'xray'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => executeTerminalCommand(preset)}
                      className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-300 transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {/* Terminal Prompt */}
                <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-black">
                  <span className="text-emerald-400 font-mono text-xs shrink-0">~$</span>
                  <input
                    ref={terminalInputRef}
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    onKeyDown={handleTerminalKeyDown}
                    placeholder='Type a command (e.g. "help") and press Enter...'
                    aria-label="Developer terminal command input"
                    className="w-full bg-transparent text-base sm:text-xs font-mono text-white placeholder-zinc-600 focus:outline-none cursor-text"
                    maxLength={120}
                  />
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
