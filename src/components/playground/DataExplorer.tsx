"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, LineChart as LineIcon, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type DatasetKey = "learning" | "energy";
type ChartMode = "bar" | "line" | "area";

const DEMO_DATASETS: Record<
  DatasetKey,
  {
    label: string;
    unit: string;
    description: string;
    rows: { label: string; primary: number; secondary: number; group: string }[];
    primaryName: string;
    secondaryName: string;
  }
> = {
  learning: {
    label: "Study & Practice (Demo)",
    unit: "hrs",
    description: "Illustrative sample dataset exploring weekly theory vs. hands-on coding hours.",
    primaryName: "Hands-On Coding",
    secondaryName: "Core Theory",
    rows: [
      { label: "Wk 1", primary: 12, secondary: 8, group: "Q1" },
      { label: "Wk 2", primary: 15, secondary: 7, group: "Q1" },
      { label: "Wk 3", primary: 11, secondary: 10, group: "Q1" },
      { label: "Wk 4", primary: 18, secondary: 9, group: "Q2" },
      { label: "Wk 5", primary: 20, secondary: 8, group: "Q2" },
      { label: "Wk 6", primary: 17, secondary: 11, group: "Q2" },
      { label: "Wk 7", primary: 22, secondary: 9, group: "Q2" },
      { label: "Wk 8", primary: 25, secondary: 10, group: "Q2" },
    ],
  },
  energy: {
    label: "Recycling Recovery (Demo)",
    unit: "kg",
    description: "Illustrative demonstration dataset modeling material recovery batches across weeks.",
    primaryName: "Sorted Plastic",
    secondaryName: "Paper & Board",
    rows: [
      { label: "Wk 1", primary: 42, secondary: 58, group: "Q1" },
      { label: "Wk 2", primary: 48, secondary: 62, group: "Q1" },
      { label: "Wk 3", primary: 55, secondary: 60, group: "Q1" },
      { label: "Wk 4", primary: 61, secondary: 68, group: "Q2" },
      { label: "Wk 5", primary: 67, secondary: 72, group: "Q2" },
      { label: "Wk 6", primary: 73, secondary: 76, group: "Q2" },
      { label: "Wk 7", primary: 69, secondary: 81, group: "Q2" },
      { label: "Wk 8", primary: 80, secondary: 85, group: "Q2" },
    ],
  },
};

export function DataExplorer() {
  const [datasetKey, setDatasetKey] = useState<DatasetKey>("learning");
  const [chartMode, setChartMode] = useState<ChartMode>("area");
  const [segment, setSegment] = useState<"ALL" | "Q1" | "Q2">("ALL");

  const dataset = DEMO_DATASETS[datasetKey];

  const filtered = useMemo(() => {
    if (segment === "ALL") return dataset.rows;
    return dataset.rows.filter((r) => r.group === segment);
  }, [dataset, segment]);

  const stats = useMemo(() => {
    const vals = filtered.map((d) => d.primary);
    const total = vals.reduce((a, b) => a + b, 0);
    const avg = vals.length ? total / vals.length : 0;
    const max = vals.length ? Math.max(...vals) : 0;
    const min = vals.length ? Math.min(...vals) : 0;
    return { total, avg, max, min };
  }, [filtered]);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(DEMO_DATASETS) as DatasetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setDatasetKey(key)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer",
                datasetKey === key
                  ? "bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] border-transparent"
                  : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-violet)]"
              )}
            >
              {DEMO_DATASETS[key].label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Segment Filter */}
          <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5">
            {(["ALL", "Q1", "Q2"] as const).map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setSegment(seg)}
                className={cn(
                  "rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer",
                  segment === seg
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm"
                    : "text-[var(--text-muted)]"
                )}
              >
                {seg === "ALL" ? "All Wks" : seg === "Q1" ? "Wks 1–3" : "Wks 4–8"}
              </button>
            ))}
          </div>

          {/* Chart Type Switcher */}
          <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5">
            {(
              [
                { id: "area", icon: TrendingUp, label: "Area" },
                { id: "bar", icon: BarChart3, label: "Bar" },
                { id: "line", icon: LineIcon, label: "Line" },
              ] as const
            ).map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setChartMode(id)}
                aria-label={`${label} chart`}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                  chartMode === id
                    ? "bg-[var(--accent-violet)] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs font-mono text-[var(--text-muted)]">
        Sample demonstration data — {dataset.description}
      </p>

      {/* Dynamic Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: `Total (${dataset.primaryName})`, val: `${stats.total} ${dataset.unit}` },
          { label: "Average / Week", val: `${stats.avg.toFixed(1)} ${dataset.unit}` },
          { label: "Peak Value", val: `${stats.max} ${dataset.unit}` },
          { label: "Lowest Value", val: `${stats.min} ${dataset.unit}` },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {s.label}
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-[var(--text-primary)]">
              {s.val}
            </p>
          </div>
        ))}
      </div>

      {/* Chart Canvas */}
      <div className="h-[290px] w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4">
        <ResponsiveContainer width="100%" height="100%">
          {chartMode === "bar" ? (
            <BarChart data={filtered}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(121,84,199,0.14)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--text-muted)" }} />
              <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="primary" name={dataset.primaryName} fill="#7954C7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="secondary" name={dataset.secondaryName} fill="#C6A76B" radius={[6, 6, 0, 0]} />
            </BarChart>
          ) : chartMode === "line" ? (
            <LineChart data={filtered}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(121,84,199,0.14)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--text-muted)" }} />
              <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <Line type="monotone" dataKey="primary" name={dataset.primaryName} stroke="#7954C7" strokeWidth={2.6} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="secondary" name={dataset.secondaryName} stroke="#C6A76B" strokeWidth={2.4} dot={{ r: 4 }} />
            </LineChart>
          ) : (
            <AreaChart data={filtered}>
              <defs>
                <linearGradient id="pgViolet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7954C7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#7954C7" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="pgGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C6A76B" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#C6A76B" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(121,84,199,0.14)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--text-muted)" }} />
              <YAxis tick={{ fontSize: 11, fill: "var(--text-muted)" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-card)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="primary" name={dataset.primaryName} stroke="#7954C7" strokeWidth={2.5} fill="url(#pgViolet)" />
              <Area type="monotone" dataKey="secondary" name={dataset.secondaryName} stroke="#C6A76B" strokeWidth={2.2} fill="url(#pgGold)" />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
