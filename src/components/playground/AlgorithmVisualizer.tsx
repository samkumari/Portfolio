"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Flag, MapPin, Play, RotateCcw, Shuffle, Square } from "lucide-react";
import { cn } from "@/lib/utils";

type AlgoType = "bfs" | "dfs" | "dijkstra";
type ToolMode = "wall" | "start" | "end";

const ROWS = 9;
const COLS = 17;

const keyOf = (r: number, c: number) => `${r},${c}`;

function computePathfinding(
  algo: AlgoType,
  start: [number, number],
  end: [number, number],
  walls: Set<string>
): { visited: string[]; path: string[] } {
  const dirs = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  const startK = keyOf(start[0], start[1]);
  const endK = keyOf(end[0], end[1]);
  const visitedOrder: string[] = [];
  const parent = new Map<string, string>();
  const seen = new Set<string>([startK]);

  if (algo === "bfs" || algo === "dijkstra") {
    const queue: [number, number][] = [start];
    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      const curK = keyOf(r, c);
      visitedOrder.push(curK);
      if (curK === endK) break;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nk = keyOf(nr, nc);
        if (
          nr >= 0 &&
          nr < ROWS &&
          nc >= 0 &&
          nc < COLS &&
          !walls.has(nk) &&
          !seen.has(nk)
        ) {
          seen.add(nk);
          parent.set(nk, curK);
          queue.push([nr, nc]);
        }
      }
    }
  } else {
    const stack: [number, number][] = [start];
    const dfsSeen = new Set<string>();
    while (stack.length > 0) {
      const [r, c] = stack.pop()!;
      const curK = keyOf(r, c);
      if (dfsSeen.has(curK)) continue;
      dfsSeen.add(curK);
      visitedOrder.push(curK);
      if (curK === endK) break;
      for (let i = dirs.length - 1; i >= 0; i--) {
        const [dr, dc] = dirs[i];
        const nr = r + dr;
        const nc = c + dc;
        const nk = keyOf(nr, nc);
        if (
          nr >= 0 &&
          nr < ROWS &&
          nc >= 0 &&
          nc < COLS &&
          !walls.has(nk) &&
          !dfsSeen.has(nk)
        ) {
          if (!parent.has(nk)) parent.set(nk, curK);
          stack.push([nr, nc]);
        }
      }
    }
  }

  const path: string[] = [];
  if (parent.has(endK) || startK === endK) {
    let cur: string | undefined = endK;
    while (cur) {
      path.unshift(cur);
      if (cur === startK) break;
      cur = parent.get(cur);
    }
  }

  return { visited: visitedOrder, path };
}

export function AlgorithmVisualizer() {
  const [algo, setAlgo] = useState<AlgoType>("bfs");
  const [tool, setTool] = useState<ToolMode>("wall");
  const [start, setStart] = useState<[number, number]>([4, 2]);
  const [end, setEnd] = useState<[number, number]>([4, 14]);
  const [walls, setWalls] = useState<Set<string>>(
    () => new Set(["1,7", "2,7", "3,7", "4,7", "5,7", "6,7", "2,11", "3,11", "4,11", "5,11", "6,11", "7,11"])
  );
  const [visited, setVisited] = useState<Set<string>>(() => new Set());
  const [path, setPath] = useState<Set<string>>(() => new Set());
  const [running, setRunning] = useState(false);
  const [statusText, setStatusText] = useState("Click cells to toggle obstacles, then run an algorithm.");
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const clearSearch = () => {
    clearTimers();
    setVisited(new Set());
    setPath(new Set());
    setRunning(false);
  };

  const handleCellClick = (r: number, c: number) => {
    if (running) return;
    const k = keyOf(r, c);
    clearSearch();

    if (tool === "start") {
      if (k === keyOf(end[0], end[1])) return;
      walls.delete(k);
      setStart([r, c]);
      return;
    }
    if (tool === "end") {
      if (k === keyOf(start[0], start[1])) return;
      walls.delete(k);
      setEnd([r, c]);
      return;
    }
    if (k === keyOf(start[0], start[1]) || k === keyOf(end[0], end[1])) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const runAlgorithm = () => {
    clearSearch();
    const { visited: order, path: finalPath } = computePathfinding(algo, start, end, walls);
    setRunning(true);
    setStatusText(`Running ${algo.toUpperCase()}...`);

    const stepMs = 16;
    order.forEach((cellKey, i) => {
      const t = window.setTimeout(() => {
        setVisited((prev) => {
          const next = new Set(prev);
          next.add(cellKey);
          return next;
        });
      }, i * stepMs);
      timersRef.current.push(t);
    });

    const afterVisit = order.length * stepMs + 80;
    if (finalPath.length > 0) {
      finalPath.forEach((cellKey, j) => {
        const t = window.setTimeout(() => {
          setPath((prev) => {
            const next = new Set(prev);
            next.add(cellKey);
            return next;
          });
        }, afterVisit + j * 28);
        timersRef.current.push(t);
      });
      timersRef.current.push(
        window.setTimeout(() => {
          setRunning(false);
          setStatusText(
            `${algo.toUpperCase()} visited ${order.length} cells • Path length: ${finalPath.length - 1} steps.`
          );
        }, afterVisit + finalPath.length * 28 + 40)
      );
    } else {
      timersRef.current.push(
        window.setTimeout(() => {
          setRunning(false);
          setStatusText(`No path found after visiting ${order.length} cells.`);
        }, afterVisit)
      );
    }
  };

  const randomizeWalls = () => {
    clearSearch();
    const next = new Set<string>();
    const sK = keyOf(start[0], start[1]);
    const eK = keyOf(end[0], end[1]);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const k = keyOf(r, c);
        if (k !== sK && k !== eK && Math.random() < 0.24) {
          next.add(k);
        }
      }
    }
    setWalls(next);
    setStatusText("Random obstacles generated. Press Run to visualize.");
  };

  const resetAll = () => {
    clearSearch();
    setWalls(new Set());
    setStart([4, 2]);
    setEnd([4, 14]);
    setStatusText("Grid cleared. Place walls or choose an algorithm.");
  };

  return (
    <div className="space-y-5">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "bfs", label: "Breadth-First Search" },
              { id: "dfs", label: "Depth-First Search" },
              { id: "dijkstra", label: "Dijkstra's" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={running}
              onClick={() => {
                setAlgo(item.id);
                clearSearch();
              }}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer disabled:opacity-50",
                algo === item.id
                  ? "bg-[#30233D] dark:bg-[#E6E0F8] text-[#F8F7F4] dark:text-[#202024] border-transparent"
                  : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "wall", icon: Square, label: "Wall" },
              { id: "start", icon: MapPin, label: "Start" },
              { id: "end", icon: Flag, label: "End" },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              type="button"
              disabled={running}
              onClick={() => setTool(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono border cursor-pointer disabled:opacity-50",
                tool === id
                  ? "border-[var(--accent-violet)] bg-[var(--bg-lavender)] text-[var(--text-primary)]"
                  : "border-[var(--border-subtle)] text-[var(--text-muted)]"
              )}
            >
              <Icon className="w-3 h-3" />
              {label}
            </button>
          ))}

          <button
            type="button"
            disabled={running}
            onClick={randomizeWalls}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-violet)] cursor-pointer disabled:opacity-50"
          >
            <Shuffle className="w-3 h-3" />
            Maze
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-violet)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
          <button
            type="button"
            disabled={running}
            onClick={runAlgorithm}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium bg-[#7954C7] text-white hover:opacity-90 cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" />
            Run
          </button>
        </div>
      </div>

      {/* Interactive Grid */}
      <div className="overflow-x-auto pb-2">
        <div
          className="grid gap-1 mx-auto min-w-[460px] max-w-[780px] p-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
          role="grid"
          aria-label="Pathfinding grid"
        >
          {Array.from({ length: ROWS * COLS }).map((_, index) => {
            const r = Math.floor(index / COLS);
            const c = index % COLS;
            const k = keyOf(r, c);
            const isStart = r === start[0] && c === start[1];
            const isEnd = r === end[0] && c === end[1];
            const isWall = walls.has(k);
            const isPath = path.has(k);
            const isVisited = visited.has(k);

            return (
              <button
                key={k}
                type="button"
                onClick={() => handleCellClick(r, c)}
                aria-label={`Cell ${r}, ${c}`}
                className={cn(
                  "aspect-square rounded-md border transition-all duration-200 cursor-pointer flex items-center justify-center",
                  isStart
                    ? "bg-[#3B5F48] border-[#2C4A38] text-white scale-105"
                    : isEnd
                    ? "bg-[#C6A76B] border-[#9A7B3E] text-[#202024] scale-105"
                    : isWall
                    ? "bg-[#30233D] dark:bg-[#0E0A14] border-[#30233D]"
                    : isPath
                    ? "bg-[#C6A76B]/90 border-[#A68443] scale-95"
                    : isVisited
                    ? "bg-[#7954C7]/45 border-[#7954C7]/40"
                    : "bg-[var(--bg-card)] border-[var(--border-subtle)] hover:bg-[var(--bg-lavender)]"
                )}
              >
                {isStart && <MapPin className="w-3 h-3" />}
                {isEnd && <Flag className="w-3 h-3" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)]">
        <span>{statusText}</span>
        <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-wider">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#3B5F48]" /> Start
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#C6A76B]" /> End / Path
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#7954C7]/55" /> Visited
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#30233D]" /> Wall
          </span>
        </div>
      </div>
    </div>
  );
}
