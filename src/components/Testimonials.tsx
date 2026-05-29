"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section id="testimonios" className="relative py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Testimonios"
          title="Lo que dicen quienes ya trabajaron con nosotros."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.quote}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-7 sm:p-8"
            >
              <blockquote className="font-display text-lg leading-snug tracking-tight text-balance">
                <span className="text-accent">“</span>
                {t.quote}
                <span className="text-accent">”</span>
              </blockquote>
              <figcaption className="mt-7 pt-5 border-t border-border">
                <div className="font-medium text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">
                  {t.role} · {t.company}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
        <p className="mt-6 text-center font-mono text-[11px] text-muted-foreground">
          * Testimonios representativos. Referencias verificables bajo solicitud.
        </p>
      </div>
    </section>
  );
}
