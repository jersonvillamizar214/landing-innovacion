"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { liveMetrics } from "@/lib/data";
import { CodeStream } from "./CodeStream";

// 3D solo en cliente (el canvas WebGL no puede renderizar en el servidor).
const Datacenter3D = dynamic(
  () => import("./Datacenter3D").then((m) => m.Datacenter3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center">
        <span className="font-mono text-xs text-muted-foreground">
          cargando entorno 3D…
        </span>
      </div>
    ),
  },
);

export function Hero() {
  // Generación solar simulada: arranca determinista y va subiendo (estamos generando siempre).
  const [solar, setSolar] = useState(1.42);
  useEffect(() => {
    const id = setInterval(() => {
      setSolar((s) => s + 0.002 + Math.random() * 0.004);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-12 items-center">
          {/* Izquierda: contenido */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              <span className="rule w-8" />
              Área de Innovación y Desarrollo · Copower
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-6 font-display font-semibold tracking-tight leading-[1.04] text-balance text-4xl sm:text-5xl lg:text-6xl"
            >
              Innovación que <span className="text-accent">se demuestra</span>,
              no que se promete.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
            >
              Somos más de 20 profesionales que resuelven retos reales con
              software, IoT, inteligencia artificial, analítica en vivo y
              energía solar. Cada proyecto cierra con un número, no con una
              presentación.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#contacto"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition"
              >
                Hablemos de tu proyecto
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#casos"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-foreground/30 transition"
              >
                Ver casos de éxito
              </a>
            </motion.div>
          </div>

          {/* Derecha: stream de código vertical + datacenter 3D estático */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:flex h-[460px] gap-3 items-stretch"
          >
            <div className="w-[150px] shrink-0">
              <CodeStream />
            </div>
            <div className="flex-1">
              <Datacenter3D />
            </div>
          </motion.div>
        </div>

        {/* Panel de datos claro — claridad, no adorno */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-16 rounded-2xl border border-border bg-card overflow-hidden"
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Operación en cifras
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-live animate-live" />
              Datos en vivo
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
            {liveMetrics.map((m) => {
              const isSolar = m.key === "solar";
              return (
                <div key={m.key} className="p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <m.icon
                      className={`h-4 w-4 ${isSolar ? "text-solar" : "text-muted-foreground"}`}
                    />
                    {isSolar && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-live">
                        <span className="h-1.5 w-1.5 rounded-full bg-live animate-live" />
                        en vivo
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums">
                      {isSolar ? solar.toFixed(2) : m.value}
                    </span>
                    {m.unit && (
                      <span className="text-base font-medium text-muted-foreground">
                        {m.unit}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-muted-foreground leading-snug">
                    {m.label}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
