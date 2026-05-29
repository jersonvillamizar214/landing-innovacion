"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { ArrowUpRight } from "lucide-react";

export function CaseStudies() {
  return (
    <section
      id="casos"
      className="relative py-24 sm:py-32 border-y border-[var(--border)] bg-[var(--muted)]/30"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Casos de éxito"
          title="Impacto medible, no slides."
          description="Cuatro proyectos representativos del último ciclo. Métricas reales auditadas con el cliente."
        />

        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {caseStudies.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-7 hover:border-[var(--accent)]/40 transition-colors"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]/20 text-[var(--accent)]">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                  {c.sector}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {c.description}
              </p>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                    Impacto
                  </div>
                  <div className="mt-1 font-display text-2xl font-semibold text-[var(--renewable)]">
                    {c.impact}
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
