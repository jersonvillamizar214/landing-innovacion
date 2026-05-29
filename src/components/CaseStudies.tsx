"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { key: "problem" as const, label: "El problema" },
  { key: "solution" as const, label: "La solución" },
  { key: "how" as const, label: "Cómo lo hicimos" },
];

export function CaseStudies() {
  return (
    <section
      id="casos"
      className="relative py-24 sm:py-32 border-t border-border bg-muted/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Casos de éxito"
          title="Qué problema resolvemos, cómo y con qué resultado."
          description="Tres historias reales. Misma estructura honesta: el problema, lo que hicimos, y el número que lo prueba."
        />

        <div className="mt-14 flex flex-col gap-5">
          {caseStudies.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-7 sm:p-9 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center"
            >
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span className="section-index text-accent">
                    Caso {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rule w-6" />
                  <span>{c.sector}</span>
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold tracking-tight text-balance">
                  {c.title}
                </h3>

                <div className="mt-6 grid sm:grid-cols-3 gap-5">
                  {steps.map((s) => (
                    <div key={s.key}>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        {s.label}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {c[s.key]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resultado */}
              <div className="lg:border-l lg:border-border lg:pl-12 flex lg:flex-col items-center lg:items-start gap-3">
                <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-foreground">
                  {c.result.value}
                </div>
                <div className="text-sm text-muted-foreground max-w-[10rem] leading-snug">
                  {c.result.label}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
