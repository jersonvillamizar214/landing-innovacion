"use client";

import { motion } from "framer-motion";
import { capabilities } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Capabilities() {
  return (
    <section id="capacidades" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Capacidades"
          title="Un equipo, seis frentes tecnológicos."
          description="Desde la sensórica de campo hasta la inteligencia artificial en producción, ejecutamos planes integrales de transformación digital."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 p-6 hover:border-[var(--accent)]/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]/20 text-[var(--accent)] group-hover:bg-[var(--accent)]/15 transition-colors">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold tracking-tight">
                  {c.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {c.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {c.highlights.map((h) => (
                  <li
                    key={h}
                    className="inline-flex items-center rounded-full border border-[var(--border)] bg-background/50 px-2.5 py-0.5 text-[11px] font-mono text-[var(--muted-foreground)]"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-[var(--accent)]/[0.04] via-transparent to-[var(--renewable)]/[0.03]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
