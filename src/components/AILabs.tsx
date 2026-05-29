"use client";

import { motion } from "framer-motion";
import { aiLabs } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { FlaskConical } from "lucide-react";

export function AILabs() {
  return (
    <section
      id="laboratorios"
      className="relative py-24 sm:py-32 border-y border-[var(--border)] bg-[var(--muted)]/30"
    >
      <div className="absolute inset-0 -z-10 bg-grid bg-radial-fade opacity-50" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Laboratorios IA"
          title="Tres laboratorios. Una misma obsesión: producción."
          description="No demos de feria. Modelos y agentes que viven en clientes reales, midiendo impacto cada día."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {aiLabs.map((lab, i) => (
            <motion.div
              key={lab.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7"
            >
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[var(--accent)]/10 blur-3xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  <FlaskConical className="h-3 w-3" />
                  Lab #{String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight flex items-center gap-2">
                  <lab.icon className="h-5 w-5 text-[var(--accent)]" />
                  {lab.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {lab.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
