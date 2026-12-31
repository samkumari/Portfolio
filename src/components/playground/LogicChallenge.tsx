"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Difficulty = "Easy" | "Medium" | "Hard";

interface Puzzle {
  id: string;
  difficulty: Difficulty;
  prompt: string;
  code?: string;
  options: string[];
  answerIndex: number;
  hint: string;
  explanation: string;
}

const PUZZLES: Puzzle[] = [
  {
    id: "e1",
    difficulty: "Easy",
    prompt: "Which data structure operates on FIFO (First-In, First-Out) order and powers BFS?",
    options: ["Stack", "Queue", "Binary Heap", "Hash Set"],
    answerIndex: 1,
    hint: "Think of people waiting in a line.",
    explanation: "Queues dequeue elements in the exact order they were added, ensuring BFS visits nodes level by level.",
  },
  {
    id: "e2",
    difficulty: "Easy",
    prompt: "What does the following sequence resolve to?",
    code: "2, 4, 8, 16, ?",
    options: ["24", "30", "32", "64"],
    answerIndex: 2,
    hint: "Each value doubles the previous power of 2.",
    explanation: "Powers of 2: 2¹, 2², 2³, 2⁴, and 2⁵ = 32.",
  },
  {
    id: "m1",
    difficulty: "Medium",
    prompt: "What is the time complexity of binary search on a sorted array of n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answerIndex: 1,
    hint: "Every step discards half of the remaining search space.",
    explanation: "Halving the interval each comparison yields logarithmic complexity: O(log n).",
  },
  {
    id: "m2",
    difficulty: "Medium",
    prompt: "What will this Python snippet print?",
    code: "nums = [1, 2, 3, 4]\nprint(sum(x*x for x in nums if x % 2 == 0))",
    options: ["10", "14", "20", "30"],
    answerIndex: 2,
    hint: "Filter even numbers first, then square and sum them.",
    explanation: "Even numbers are 2 and 4 → 2² + 4² = 4 + 16 = 20.",
  },
  {
    id: "h1",
    difficulty: "Hard",
    prompt: "In a DAG with V vertices and E edges, which algorithm visits dependencies in valid order in O(V + E)?",
    options: ["Topological Sort", "Floyd-Warshall", "Bubble Sort", "Bellman-Ford"],
    answerIndex: 0,
    hint: "Used in build systems, task schedulers, and agent execution pipelines.",
    explanation: "Topological sort (Kahn's BFS or DFS post-order) orders DAG nodes linearly in O(V + E).",
  },
  {
    id: "h2",
    difficulty: "Hard",
    prompt: "What is the minimum number of comparisons to find the max of n unsorted elements?",
    options: ["n - 1", "n", "log n", "n log n"],
    answerIndex: 0,
    hint: "Think of a knockout tournament where every losing element gets eliminated once.",
    explanation: "Each comparison eliminates 1 element; leaving 1 winner requires exactly n - 1 comparisons.",
  },
];

export function LogicChallenge() {
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy");
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const questions = PUZZLES.filter((p) => p.difficulty === difficulty);
  const current = questions[step];

  const reset = (nextDiff: Difficulty = difficulty) => {
    setDifficulty(nextDiff);
    setStep(0);
    setScore(0);
    setSelected(null);
    setShowHint(false);
    setFinished(false);
  };

  const handleChoose = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === current.answerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setFinished(true);
    } else {
      setStep((prev) => prev + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(["Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => reset(d)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer",
                difficulty === d
                  ? "bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] border-transparent"
                  : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)]"
              )}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="rounded-full bg-[var(--bg-lavender)] px-3 py-1 text-[var(--text-primary)]">
            Score: {score}/{questions.length}
          </span>
          <button
            type="button"
            onClick={() => reset(difficulty)}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {finished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl border border-[#C6A76B]/50 bg-gradient-to-br from-[#FBF8F1] to-[#E6E0F8]/55 dark:from-[#241C2B] dark:to-[#1C1624] p-8 sm:p-10 text-center"
        >
          <Sparkles className="w-10 h-10 text-[#C6A76B] mx-auto mb-3" />
          <h4 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
            Challenge Complete!
          </h4>
          <p className="mt-2 text-base text-[var(--text-secondary)]">
            You scored <strong>{score}</strong> out of <strong>{questions.length}</strong> on{" "}
            {difficulty} mode.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => reset(difficulty)}
              className="rounded-full bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] px-6 py-2.5 text-sm font-medium cursor-pointer"
            >
              Play Again
            </button>
            {difficulty !== "Hard" && (
              <button
                type="button"
                onClick={() => reset(difficulty === "Easy" ? "Medium" : "Hard")}
                className="rounded-full border border-[var(--border-strong)] px-6 py-2.5 text-sm font-medium cursor-pointer"
              >
                Try {difficulty === "Easy" ? "Medium" : "Hard"}
              </button>
            )}
          </div>
        </motion.div>
      ) : (
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-violet)]">
              {difficulty} • Puzzle {step + 1} of {questions.length}
            </span>
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-violet)] cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              {showHint ? "Hide Hint" : "Hint"}
            </button>
          </div>

          <h4 className="font-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)] leading-snug">
            {current.prompt}
          </h4>

          {current.code && (
            <pre className="rounded-2xl bg-[#20182B] text-[#E6E0F8] p-4 font-mono text-xs sm:text-sm overflow-x-auto border border-white/10">
              <code>{current.code}</code>
            </pre>
          )}

          {showHint && (
            <p className="rounded-xl bg-[#C6A76B]/15 border border-[#C6A76B]/35 px-4 py-2.5 text-xs text-[#7D612C] dark:text-[#E8CF9A]">
              Hint: {current.hint}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options.map((opt, idx) => {
              const isChosen = selected === idx;
              const isCorrect = idx === current.answerIndex;
              const revealed = selected !== null;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChoose(idx)}
                  disabled={revealed}
                  className={cn(
                    "rounded-2xl border p-4 text-left text-sm font-medium transition-all flex items-center justify-between gap-2 cursor-pointer",
                    revealed && isCorrect
                      ? "bg-[#3B5F48]/15 border-[#3B5F48] text-[var(--text-primary)]"
                      : revealed && isChosen && !isCorrect
                      ? "bg-red-500/12 border-red-400 text-[var(--text-primary)]"
                      : "bg-[var(--bg-card)] border-[var(--border-subtle)] hover:border-[var(--accent-violet)]"
                  )}
                >
                  <span>{opt}</span>
                  {revealed && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-[#3B5F48] dark:text-[#84C49B] shrink-0" />
                  )}
                  {revealed && isChosen && !isCorrect && (
                    <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <p className="text-sm text-[var(--text-secondary)]">{current.explanation}</p>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 rounded-full bg-[#7954C7] text-white px-5 py-2 text-xs font-medium hover:opacity-90 cursor-pointer"
              >
                {step + 1 >= questions.length ? "See Score" : "Next Puzzle"}
              </button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
