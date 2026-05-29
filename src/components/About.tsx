"use client";

import { motion } from "framer-motion";
import { aboutStats } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="nosotros" className="relative py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20">
        <SectionHeading
          index="01"
          eyebrow="Quiénes somos"
          title="Un equipo que entiende la tecnología y el negocio."
          description="El área de Innovación y Desarrollo de Copower reúne a más de 20 profesionales certificados en software, IoT, inteligencia artificial, datos y energía. No somos un proveedor más: somos el equipo que se sienta contigo a resolver el problema de raíz y a medir el resultado."
        />

        <div className="grid grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border self-start">
          {aboutStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="bg-card p-6 sm:p-8"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-muted-foreground leading-snug">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
