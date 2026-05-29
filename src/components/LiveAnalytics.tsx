"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowDownRight, ArrowUpRight, Database, Gauge } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const regions = ["Bogotá", "Medellín", "Cali", "B/quilla", "B/manga", "Cartagena"];

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

type Event = {
  id: number;
  time: string;
  source: string;
  message: string;
  level: "ok" | "warn" | "info";
};

const sampleEvents: Omit<Event, "id" | "time">[] = [
  { source: "iot.bog-04", message: "telemetría estable · 4.2k msg/s", level: "ok" },
  { source: "ai.vision", message: "modelo v2.4 desplegado en producción", level: "info" },
  { source: "energy.solar", message: "pico generación 1.4MW", level: "ok" },
  { source: "ops.edge-med", message: "auto-scaling +2 nodos", level: "info" },
  { source: "iot.car-02", message: "latencia 38ms · p95 healthy", level: "ok" },
  { source: "ai.rag", message: "ingesta KB · 12.3k docs", level: "info" },
  { source: "energy.wind", message: "rotación óptima · 0.92", level: "ok" },
  { source: "sec.firewall", message: "1.2k req filtradas /min", level: "warn" },
];

const initialBars = [62, 78, 54, 71, 47, 83];

export function LiveAnalytics() {
  const [bars, setBars] = useState<number[]>(initialBars);
  const [throughput, setThroughput] = useState(4231);
  const [latency, setLatency] = useState(38);
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setBars((prev) => prev.map((v) => Math.max(20, Math.min(98, v + rand(-8, 8)))));
      setThroughput((t) => Math.max(3500, Math.min(5200, t + Math.round(rand(-180, 180)))));
      setLatency((l) => Math.max(25, Math.min(85, Math.round(l + rand(-6, 6)))));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let counter = 0;
    const push = () => {
      const sample = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];
      const time = new Date().toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      counter += 1;
      setEvents((prev) => [{ id: counter, time, ...sample }, ...prev].slice(0, 6));
    };
    push();
    const id = setInterval(push, 2200);
    return () => clearInterval(id);
  }, []);

  const levelColor = {
    ok: "text-[var(--renewable)]",
    warn: "text-amber-400",
    info: "text-[var(--accent)]",
  };

  return (
    <section id="analitica" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Analítica en tiempo real"
          title="Decisiones en segundos, no en informes mensuales."
          description="Plataforma de streaming que ingiere telemetría de campo, la procesa en el edge y la convierte en KPIs accionables — en vivo."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid lg:grid-cols-3 gap-5"
        >
          {/* Bars panel */}
          <div className="lg:col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-base font-semibold">
                  Consumo energético por región
                </h3>
                <p className="text-xs text-[var(--muted-foreground)] font-mono">
                  últimos 60s · % capacidad
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative inline-flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--renewable)] animate-live" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--renewable)]" />
                </span>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                  Streaming
                </span>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 h-56 items-end">
              {bars.map((v, i) => (
                <div key={regions[i]} className="flex flex-col items-center gap-2 h-full justify-end">
                  <div className="relative w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-[var(--accent)] to-[var(--renewable)] transition-[height] duration-700 ease-out"
                      style={{ height: `${v}%` }}
                    />
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[var(--muted-foreground)] tabular-nums">
                      {Math.round(v)}%
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--muted-foreground)]">
                    {regions[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* KPIs + event log */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                  <Database className="h-3 w-3 text-[var(--accent)]" /> throughput
                </div>
                <div className="mt-2 font-display text-2xl font-semibold tabular-nums text-[var(--accent)]">
                  {throughput.toLocaleString("es-CO")}
                </div>
                <div className="text-[10px] font-mono text-[var(--muted-foreground)]">
                  msg / s
                </div>
                <div className="mt-1 inline-flex items-center gap-0.5 text-[10px] text-[var(--renewable)]">
                  <ArrowUpRight className="h-3 w-3" /> estable
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                  <Gauge className="h-3 w-3 text-[var(--accent)]" /> latencia p95
                </div>
                <div className="mt-2 font-display text-2xl font-semibold tabular-nums text-[var(--renewable)]">
                  {latency}
                  <span className="text-sm">ms</span>
                </div>
                <div className="text-[10px] font-mono text-[var(--muted-foreground)]">
                  edge → dashboard
                </div>
                <div className="mt-1 inline-flex items-center gap-0.5 text-[10px] text-[var(--renewable)]">
                  <ArrowDownRight className="h-3 w-3" /> óptima
                </div>
              </div>
            </div>

            <div className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <div className="flex items-center gap-2 mb-3 text-[10px] font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                <Activity className="h-3 w-3 text-[var(--accent)]" /> event stream
              </div>
              <ul className="space-y-2">
                {events.map((e) => (
                  <li
                    key={e.id}
                    className="flex items-start gap-2 font-mono text-[11px]"
                  >
                    <span className="text-[var(--muted-foreground)] tabular-nums shrink-0">
                      {e.time}
                    </span>
                    <span className={`shrink-0 ${levelColor[e.level]}`}>●</span>
                    <span className="text-foreground/80 truncate">
                      <span className="text-[var(--muted-foreground)]">{e.source}</span>{" "}
                      {e.message}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
