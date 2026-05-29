"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { teamRoles } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Team() {
  const total = teamRoles.reduce((sum, r) => sum + r.count, 0);

  return (
    <section id="equipo" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <SectionHeading
            eyebrow="Equipo"
            title={`${total}+ profesionales. Una sola dirección.`}
            description="Equipo multidisciplinar con experiencia comprobada en proyectos críticos. Cada rol está cubierto por especialistas, no por generalistas."
            align="left"
          />
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
            <Users className="h-10 w-10 text-[var(--accent)]" />
            <div>
              <div className="font-display text-3xl font-semibold">{total}+</div>
              <div className="text-sm text-[var(--muted-foreground)]">
                profesionales certificados activos
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {teamRoles.map((r, i) => (
            <motion.div
              key={r.role}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)]/60 p-4 flex items-center justify-between"
            >
              <span className="text-sm">{r.role}</span>
              <span className="font-mono text-sm text-[var(--accent)] tabular-nums">
                ×{r.count}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
