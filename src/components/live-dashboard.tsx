"use client";

import { useEffect, useState } from "react";
import { Activity, Cpu, Leaf, Radio, TrendingUp } from "lucide-react";

function randomWalk(prev: number, min: number, max: number, step: number) {
  const delta = (Math.random() - 0.5) * step * 2;
  return Math.min(max, Math.max(min, prev + delta));
}

function Sparkline({
  data,
  color,
  height = 40,
}: {
  data: number[];
  color: string;
  height?: number;
}) {
  const width = 160;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-10"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={areaPoints}
        fill={`url(#grad-${color.replace("#", "")})`}
        stroke="none"
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Metric = {
  key: string;
  label: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
  value: number;
  min: number;
  max: number;
  step: number;
  history: number[];
  format: (n: number) => string;
};

// Deterministic seed series so SSR and first client render match.
function seed(base: number, amp: number, len = 24): number[] {
  return Array.from({ length: len }, (_, i) =>
    base + amp * Math.sin(i / 2.1) * 0.5 + amp * Math.cos(i / 3.7) * 0.25,
  );
}

const initialMetrics: Metric[] = [
  {
    key: "iot",
    label: "Sensores IoT activos",
    unit: "",
    icon: <Radio className="h-3.5 w-3.5" />,
    color: "#38bdf8",
    value: 1284,
    min: 1200,
    max: 1400,
    step: 4,
    history: seed(1280, 80),
    format: (n) => Math.round(n).toLocaleString("es-CO"),
  },
  {
    key: "ai",
    label: "Inferencias IA / min",
    unit: "",
    icon: <Cpu className="h-3.5 w-3.5" />,
    color: "#a78bfa",
    value: 8420,
    min: 7800,
    max: 9100,
    step: 60,
    history: seed(8400, 800),
    format: (n) => Math.round(n).toLocaleString("es-CO"),
  },
  {
    key: "energy",
    label: "Energía renovable",
    unit: "%",
    icon: <Leaf className="h-3.5 w-3.5" />,
    color: "#34d399",
    value: 73.4,
    min: 68,
    max: 82,
    step: 0.4,
    history: seed(74, 6),
    format: (n) => n.toFixed(1),
  },
  {
    key: "ops",
    label: "Uptime infraestructura",
    unit: "%",
    icon: <Activity className="h-3.5 w-3.5" />,
    color: "#f59e0b",
    value: 99.97,
    min: 99.85,
    max: 99.99,
    step: 0.02,
    history: seed(99.93, 0.05),
    format: (n) => n.toFixed(2),
  },
];

export function LiveDashboard() {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () =>
      setTime(
        new Date().toLocaleTimeString("es-CO", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    updateTime();
    const t = setInterval(updateTime, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setMetrics((prev) =>
        prev.map((m) => {
          const next = randomWalk(m.value, m.min, m.max, m.step);
          return {
            ...m,
            value: next,
            history: [...m.history.slice(1), next],
          };
        }),
      );
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative rounded-2xl border border-border bg-card/80 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-accent/5 glow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-renewable animate-live" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-renewable" />
          </span>
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            Live · ops.copower.io
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
          <TrendingUp className="h-3 w-3" />
          <span suppressHydrationWarning>{time || "--:--:--"}</span>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((m) => (
          <div
            key={m.key}
            className="rounded-xl border border-border bg-background/40 p-3 hover:border-accent/50 transition-colors"
          >
            <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] uppercase tracking-wider font-mono">
              <span style={{ color: m.color }}>{m.icon}</span>
              <span className="truncate">{m.label}</span>
            </div>
            <div className="mt-1 flex items-baseline gap-1">
              <span
                className="font-display text-2xl sm:text-3xl font-semibold tabular-nums"
                style={{ color: m.color }}
              >
                {m.format(m.value)}
              </span>
              {m.unit && (
                <span
                  className="text-xs font-mono"
                  style={{ color: m.color, opacity: 0.7 }}
                >
                  {m.unit}
                </span>
              )}
            </div>
            <div className="mt-1">
              <Sparkline data={m.history} color={m.color} />
            </div>
          </div>
        ))}
      </div>

      {/* Footer log */}
      <div className="mt-4 rounded-lg bg-background/40 border border-border px-3 py-2 font-mono text-[10px] text-muted-foreground flex items-center gap-2 overflow-hidden">
        <span className="text-renewable">●</span>
        <span className="truncate">
          edge-node-bog-04 ▸ stream ingest 4.2k msg/s ▸ latency 38ms ▸ p95 healthy
        </span>
      </div>
    </div>
  );
}
