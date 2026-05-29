"use client";

import { motion } from "framer-motion";
import { differentiators } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Differentiators() {
  return (
    <section
      id="diferencia"
      className="relative py-24 sm:py-32 border-t border-border bg-muted/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Qué nos diferencia"
          title="Lo que hace Innovación que otros no hacen."
          description="No competimos por precio ni por catálogo. Competimos por la forma de trabajar."
        />

        <div className="mt-14 grid sm:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-card p-7 sm:p-9"
            >
              <d.icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {d.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                {d.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
