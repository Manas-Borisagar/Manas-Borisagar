import React, { useState, useEffect, useRef, useMemo } from 'react';
import { RotateCcw, Zap } from 'lucide-react';
import { usePortfolioUX } from '../../context/PortfolioUXContext';

const SAMPLE_PROMPT =
  'const deploy = async (app) => await edge.ship({ zeroQueue: true, latencyMs: 12 });';

const TEST_DURATION_SECONDS = 15;

const TypingSandbox: React.FC = () => {
  const { openTwin } = usePortfolioUX();
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [avgLatencyMs, setAvgLatencyMs] = useState<number>(0);

  const lastKeystrokeRef = useRef<number | null>(null);
  const latenciesRef = useRef<number[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!startedAt || finished) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [startedAt, finished]);

  const metrics = useMemo(() => {
    const totalChars = typed.length;
    let correctChars = 0;
    for (let i = 0; i < totalChars; i += 1) {
      if (typed[i] === SAMPLE_PROMPT[i]) {
        correctChars += 1;
      }
    }
    const elapsedMinutes = Math.max((TEST_DURATION_SECONDS - timeLeft) / 60, 1 / 60);
    const wpm = totalChars === 0 ? 0 : Math.round(correctChars / 5 / elapsedMinutes);
    const accuracy = totalChars === 0 ? 100 : Math.round((correctChars / totalChars) * 100);
    return { wpm, accuracy };
  }, [typed, timeLeft]);

  const handleChange = (value: string) => {
    if (finished) return;
    const bounded = value.slice(0, SAMPLE_PROMPT.length);
    const now = performance.now();

    if (startedAt === null && bounded.length > 0) {
      setStartedAt(now);
    }

    if (lastKeystrokeRef.current !== null && bounded.length > typed.length) {
      const delta = Math.round(now - lastKeystrokeRef.current);
      if (delta > 0 && delta < 2000) {
        latenciesRef.current.push(delta);
        const sum = latenciesRef.current.reduce((a, b) => a + b, 0);
        setAvgLatencyMs(Math.round(sum / latenciesRef.current.length));
      }
    }
    lastKeystrokeRef.current = now;
    setTyped(bounded);

    if (bounded.length >= SAMPLE_PROMPT.length) {
      setFinished(true);
    }
  };

  const resetTest = () => {
    setTyped('');
    setTimeLeft(TEST_DURATION_SECONDS);
    setStartedAt(null);
    setFinished(false);
    setAvgLatencyMs(0);
    lastKeystrokeRef.current = null;
    latenciesRef.current = [];
    inputRef.current?.focus();
  };

  return (
    <div className="rounded-2xl bg-black/80 border border-white/10 p-4 md:p-5 space-y-4">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-zinc-400">15S KEYSTROKE TELEMETRY</span>
        <span className={timeLeft <= 5 && startedAt ? 'text-amber-400' : 'text-emerald-400'}>
          {finished ? 'COMPLETE' : `${timeLeft}s`}
        </span>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="py-2 rounded-xl bg-zinc-950 border border-white/10">
          <div className="text-[10px] font-mono text-zinc-500">WPM</div>
          <div className="text-base font-mono font-bold text-white">{metrics.wpm}</div>
        </div>
        <div className="py-2 rounded-xl bg-zinc-950 border border-white/10">
          <div className="text-[10px] font-mono text-zinc-500">ACCURACY</div>
          <div className="text-base font-mono font-bold text-emerald-400">{metrics.accuracy}%</div>
        </div>
        <div className="py-2 rounded-xl bg-zinc-950 border border-white/10">
          <div className="text-[10px] font-mono text-zinc-500">KEY DELTA</div>
          <div className="text-base font-mono font-bold text-zinc-200">{avgLatencyMs}ms</div>
        </div>
      </div>

      {/* Prompt Display with live diff */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="p-3 rounded-xl bg-zinc-950 border border-white/10 font-mono text-xs leading-relaxed select-none cursor-text"
      >
        {SAMPLE_PROMPT.split('').map((char, idx) => {
          const typedChar = typed[idx];
          let colorClass = 'text-zinc-600';
          if (typedChar !== undefined) {
            colorClass = typedChar === char ? 'text-emerald-400' : 'text-rose-400 bg-rose-500/15';
          } else if (idx === typed.length && !finished) {
            colorClass = 'text-white underline decoration-emerald-400 underline-offset-4';
          }
          return (
            <span key={idx} className={colorClass}>
              {char}
            </span>
          );
        })}
      </div>

      {/* Typing Input & Controls */}
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={typed}
          onChange={(e) => handleChange(e.target.value)}
          disabled={finished}
          placeholder="Click here and type the snippet above..."
          aria-label="Live typing speed test input"
          className="flex-1 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-base sm:text-xs font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-400/50 cursor-text disabled:opacity-50"
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="button"
          onClick={resetTest}
          aria-label="Reset typing test"
          className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {finished && (
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs">
          <span className="text-emerald-300 font-mono flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            {metrics.wpm} WPM at {metrics.accuracy}% accuracy!
          </span>
          <button
            type="button"
            onClick={() => openTwin('fit')}
            className="text-[11px] font-mono underline text-white hover:text-emerald-300"
          >
            Hire Manas →
          </button>
        </div>
      )}
    </div>
  );
};

export default TypingSandbox;
