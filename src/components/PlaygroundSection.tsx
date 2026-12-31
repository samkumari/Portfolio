"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Bot, Brain, Route, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DataExplorer } from "@/components/playground/DataExplorer";
import { AlgorithmVisualizer } from "@/components/playground/AlgorithmVisualizer";
import { AIWorkflowExplorer } from "@/components/playground/AIWorkflowExplorer";
import { LogicChallenge } from "@/components/playground/LogicChallenge";
import { cn } from "@/lib/utils";

type TabId = "data" | "algo" | "ai" | "logic";

const TABS: {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "data", label: "Data Explorer", shortLabel: "Data", icon: BarChart3 },
  { id: "algo", label: "Algorithm Visualizer", shortLabel: "Algorithms", icon: Route },
  { id: "ai", label: "AI Workflow Explorer", shortLabel: "AI Flow", icon: Bot },
  { id: "logic", label: "Logic Challenge", shortLabel: "Logic", icon: Brain },
];

export function PlaygroundSection() {
  const [activeTab, setActiveTab] = useState<TabId>("algo");

  return (
    <section id="playground" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            number="08"
            eyebrow="Interactive Playground"
            title="A little more than code."
            description="Exploring technology through curiosity and experimentation. These live demos are standalone interactive sandboxes built for this portfolio."
            className="mb-0"
          />

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A76B]/45 bg-[#C6A76B]/14 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A6D33] dark:text-[#E4C98E] w-fit">
            <Sparkles className="w-3 h-3" />
            Interactive Demonstrations
          </span>
        </div>

        <div className="rounded-[2.2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[var(--shadow-soft)] overflow-hidden">
          {/* Tabs header */}
          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3 sm:p-4 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              {TABS.map(({ id, label, icon: Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={cn(
                      "relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                      active
                        ? "text-[#F8F7F4] dark:text-[#202024]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="playground-active-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#30233D] dark:bg-[#E6E0F8]"
                      />
                    )}
                    <Icon className="relative z-10 w-4 h-4" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Interactive Surface */}
          <div className="p-5 sm:p-8 lg:p-10 min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {activeTab === "data" && <DataExplorer />}
                {activeTab === "algo" && <AlgorithmVisualizer />}
                {activeTab === "ai" && <AIWorkflowExplorer />}
                {activeTab === "logic" && <LogicChallenge />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
