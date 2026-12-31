"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Compass,
  Play,
  Send,
  Wrench,
  Zap,
  MessageSquareText,
} from "lucide-react";
import { cn } from "@/lib/utils";

const WORKFLOW_NODES = [
  {
    id: "input",
    title: "User Input",
    icon: MessageSquareText,
    role: "Captures intent, constraints, and context from the user prompt.",
    exampleIn: "\"Plan my exam prep week around Java DSA and SQL.\"",
    exampleOut: "Structured goal intent + time constraints",
  },
  {
    id: "agent",
    title: "AI Agent",
    icon: Bot,
    role: "Central reasoning controller interpreting the goal and orchestrating next actions.",
    exampleIn: "Structured goal intent",
    exampleOut: "Decision to decompose into multi-step plan",
  },
  {
    id: "planning",
    title: "Planning",
    icon: Compass,
    role: "Breaks a broad objective into prioritized milestones and checks dependencies.",
    exampleIn: "Objective + available study days",
    exampleOut: "Ordered task checklist & schedule draft",
  },
  {
    id: "tools",
    title: "Tool Selection",
    icon: Wrench,
    role: "Chooses external utilities—calendar API, retrieval lookup, or calculator.",
    exampleIn: "Checklist requiring scheduling/data",
    exampleOut: "Selected tool calls with validated parameters",
  },
  {
    id: "execution",
    title: "Execution",
    icon: Zap,
    role: "Runs the selected tools safely, validates outputs, and handles retries if needed.",
    exampleIn: "Tool call payloads",
    exampleOut: "Verified schedule blocks & summary facts",
  },
  {
    id: "response",
    title: "Response",
    icon: Send,
    role: "Synthesizes results into a clear, actionable answer with next recommendations.",
    exampleIn: "Validated execution results",
    exampleOut: "Personalized weekly study plan ready for feedback",
  },
];

export function AIWorkflowExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [simulating, setSimulating] = useState(false);

  useEffect(() => {
    if (!simulating) return;
    if (activeIndex >= WORKFLOW_NODES.length - 1) {
      const stopTimer = window.setTimeout(() => setSimulating(false), 900);
      return () => window.clearTimeout(stopTimer);
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => prev + 1);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [simulating, activeIndex]);

  const startSimulation = () => {
    setActiveIndex(0);
    setSimulating(true);
  };

  const node = WORKFLOW_NODES[activeIndex];
  const Icon = node.icon;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-mono text-[var(--text-muted)]">
          Conceptual demonstration — select any stage to inspect its role in an agentic loop.
        </p>
        <button
          type="button"
          onClick={startSimulation}
          disabled={simulating}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#7954C7] text-white px-4 py-1.5 text-xs font-medium hover:opacity-90 cursor-pointer disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5" />
          {simulating ? "Simulating..." : "Simulate Workflow"}
        </button>
      </div>

      {/* Node Chain */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {WORKFLOW_NODES.map((n, idx) => {
          const NodeIcon = n.icon;
          const isActive = idx === activeIndex;
          const isDone = simulating && idx < activeIndex;
          return (
            <div key={n.id} className="relative flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => {
                  setSimulating(false);
                  setActiveIndex(idx);
                }}
                className={cn(
                  "w-full rounded-2xl border p-4 text-left transition-all cursor-pointer",
                  isActive
                    ? "bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] border-[#7954C7] shadow-lg"
                    : isDone
                    ? "bg-[var(--bg-lavender)] border-[var(--accent-violet)]/50 text-[var(--text-primary)]"
                    : "bg-[var(--bg-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-violet)]/50"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <NodeIcon className={cn("w-4 h-4", isActive ? "text-[#C6A76B]" : "text-[var(--accent-violet)]")} />
                  <span className="font-mono text-[10px] opacity-70">0{idx + 1}</span>
                </div>
                <p className="font-display text-xs sm:text-[13px] font-semibold leading-tight">
                  {n.title}
                </p>
              </motion.button>
              {idx < WORKFLOW_NODES.length - 1 && (
                <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 -mr-1.5 z-10" />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Inspector */}
      <motion.div
        key={node.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-6 sm:p-7"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-[var(--bg-lavender)] text-[var(--accent-violet)] flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-violet)]">
              Stage 0{activeIndex + 1} of 0{WORKFLOW_NODES.length}
            </p>
            <h4 className="font-serif text-xl font-medium text-[var(--text-primary)]">
              {node.title}
            </h4>
          </div>
        </div>
        <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed mb-5">
          {node.role}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Example Input
            </p>
            <p className="font-mono text-xs text-[var(--text-primary)]">{node.exampleIn}</p>
          </div>
          <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
              Expected Output
            </p>
            <p className="font-mono text-xs text-[var(--text-primary)]">{node.exampleOut}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
