"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { liveMetrics } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
        >
          <span className="rule w-8" />
          Área de Innovación y Desarrollo · Copower
        </motion.div>

        {/* Titular editorial grande */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-6 font-display font-semibold tracking-tight leading-[1.04] text-balance text-5xl sm:text-6xl lg:text-7xl max-w-4xl"
        >
          Innovación que{" "}
          <span className="text-accent">se demuestra</span>, no que se promete.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted-foreground text-pretty"
        >
          Somos más de 20 profesionales que resuelven retos reales con software,
          IoT, inteligencia artificial, analítica en vivo y energía solar.
          Cada proyecto cierra con un número, no con una presentación.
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
            {liveMetrics.map((m) => (
              <div key={m.key} className="p-5 sm:p-6">
                <m.icon className="h-4 w-4 text-muted-foreground" />
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums">
                    {m.value}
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
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
