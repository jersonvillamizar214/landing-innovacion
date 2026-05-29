"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { LiveDashboard } from "./live-dashboard";

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 bg-grid bg-radial-fade" />
      <div className="absolute left-1/2 -top-40 -z-10 -translate-x-1/2 h-[600px] w-[1000px] rounded-full bg-accent/20 blur-3xl opacity-40" />
      <div className="absolute right-0 top-1/3 -z-10 h-[400px] w-[400px] rounded-full bg-renewable/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur px-3 py-1 text-xs font-mono text-muted-foreground"
          >
            <Sparkles className="h-3 w-3 text-accent" />
            <span>Área de Innovación y Desarrollo · Copower</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-display text-balance text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]"
          >
            Innovación que conecta{" "}
            <span className="bg-gradient-to-r from-accent to-renewable bg-clip-text text-transparent">
              tecnología, energía y datos
            </span>{" "}
            en tiempo real.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 text-pretty text-lg text-muted-foreground max-w-xl"
          >
            Somos un equipo de{" "}
            <strong className="text-foreground font-semibold">
              más de 20 profesionales certificados
            </strong>{" "}
            ejecutando planes integrales en tecnologías de la información, IoT,
            inteligencia artificial, analítica en tiempo real y energías
            renovables.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium hover:opacity-90 transition group"
            >
              Hablemos de tu proyecto
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#capacidades"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur px-5 py-3 text-sm font-medium hover:border-accent/50 transition"
            >
              Conoce nuestras capacidades
            </a>
          </motion.div>

          {/* Mini stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { v: "20+", l: "Profesionales certificados" },
              { v: "5", l: "Líneas tecnológicas" },
              { v: "24/7", l: "Operación en tiempo real" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl font-semibold text-foreground">
                  {s.v}
                </div>
                <div className="mt-1 text-xs text-muted-foreground leading-snug">
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column: live dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <LiveDashboard />
          <div className="pointer-events-none absolute -inset-x-8 -bottom-8 h-32 bg-gradient-to-t from-background to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
