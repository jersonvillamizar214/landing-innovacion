"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { certifications } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section id="certificaciones" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Certificaciones"
          title="Estándares globales, ejecución local."
          description="Procesos certificados y profesionales acreditados en las principales tecnologías y normativas de la industria."
        />

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {certifications.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="group rounded-xl border border-[var(--border)] bg-[var(--card)]/60 p-5 hover:border-[var(--accent)]/40 transition-colors"
            >
              <ShieldCheck className="h-5 w-5 text-[var(--renewable)]" />
              <div className="mt-3 font-display text-lg font-semibold tracking-tight">
                {c.name}
              </div>
              <div className="mt-0.5 text-xs font-mono uppercase tracking-wider text-[var(--muted-foreground)]">
                {c.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
