"use client";

import { motion } from "framer-motion";
import { benefits } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Benefits() {
  return (
    <section id="beneficios" className="relative py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Beneficios"
          title="Qué ganas tú al trabajar con nosotros."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <b.icon className="h-6 w-6 text-accent" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {b.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
