"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section
      id="proyectos"
      className="relative py-24 sm:py-32 border-t border-border bg-muted/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Proyectos"
          title="Una muestra de lo que hemos construido."
          description="Proyectos representativos en energía, industria, datos e IA. Cada uno con un resultado concreto."
        />

        <div className="mt-12 border-t border-border">
          {projects.map((p, i) => (
            <motion.a
              key={p.name}
              href="#contacto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] items-center gap-2 sm:gap-8 border-b border-border py-6 hover:px-2 transition-all"
            >
              <span className="font-display text-lg sm:text-xl font-medium tracking-tight group-hover:text-accent transition-colors">
                {p.name}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {p.category}
              </span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                {p.metric}
                <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
