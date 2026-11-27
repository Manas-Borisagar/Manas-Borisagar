import React, { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIdx: number;
}

const QUESTIONS: QuizQuestion[] = [
  {
    prompt: 'What is the time complexity of Binary Search on a sorted array of n items?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
    correctIdx: 1,
  },
  {
    prompt: 'If a train travels 180 km in 2.5 hours, what is its speed in m/s?',
    options: ['18 m/s', '20 m/s', '24 m/s', '72 m/s'],
    correctIdx: 1,
  },
];

const PlacementPrepSandbox: React.FC = () => {
  const [qIndex, setQIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const current = QUESTIONS[qIndex];

  const isCorrect = selectedIdx === current.correctIdx;

  const nextQuestion = () => {
    setSelectedIdx(null);
    setQIndex((prev) => (prev + 1) % QUESTIONS.length);
  };

  return (
    <div className="rounded-2xl bg-black/80 border border-white/10 p-4 md:p-5 space-y-4">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-zinc-400">APTITUDE &amp; DSA DRILL</span>
        <span className="text-emerald-400">
          Q{qIndex + 1} / {QUESTIONS.length}
        </span>
      </div>

      <p className="text-xs md:text-sm text-zinc-200 leading-relaxed font-medium">
        {current.prompt}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {current.options.map((opt, idx) => {
          const picked = selectedIdx === idx;
          const showRight = selectedIdx !== null && idx === current.correctIdx;
          const showWrong = picked && idx !== current.correctIdx;

          return (
            <button
              key={opt}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-2 rounded-xl border text-left text-xs font-mono transition-all ${
                showRight
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-semibold'
                  : showWrong
                    ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                    : 'bg-zinc-950 border-white/10 text-zinc-300 hover:border-white/30'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
          {selectedIdx !== null && (
            <>
              <CheckCircle2
                className={`w-3.5 h-3.5 ${isCorrect ? 'text-emerald-400' : 'text-amber-400'}`}
                aria-hidden="true"
              />
              <span>{isCorrect ? 'Correct! Readiness +1' : 'Check highlighted answer'}</span>
            </>
          )}
        </span>
        <button
          type="button"
          onClick={nextQuestion}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-[11px] font-mono text-white"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Next Drill</span>
        </button>
      </div>
    </div>
  );
};

export default PlacementPrepSandbox;
