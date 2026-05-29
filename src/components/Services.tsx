"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  const featured = services.find((s) => s.featured)!;
  const rest = services.filter((s) => !s.featured);

  return (
    <section id="servicios" className="relative py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Servicios"
          title="Lo que ofrecemos, y sabemos hacer."
          description="Desde energía solar hasta inteligencia artificial. Servicios que se integran entre sí para resolver el problema completo, no una parte."
        />

        {/* Servicio destacado: Panel Solar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid lg:grid-cols-2 gap-8 lg:gap-12 rounded-3xl border border-border bg-card p-8 sm:p-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-solar/30 bg-solar/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-solar">
              <featured.icon className="h-3.5 w-3.5" />
              Servicio destacado
            </div>
            <h3 className="mt-5 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              {featured.title}
            </h3>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
              {featured.description}
            </p>
            <a
              href="#contacto"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              Cotiza tu instalación solar
              <ArrowUpRight className="h-4 w-4 text-solar transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <ul className="flex flex-col justify-center gap-4 lg:border-l lg:border-border lg:pl-12">
            {featured.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-solar/10 text-solar">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-sm sm:text-base">{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Resto de servicios */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {rest.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-card p-7 hover:bg-muted/40 transition-colors"
            >
              <s.icon className="h-5 w-5 text-foreground" strokeWidth={1.75} />
              <h4 className="mt-4 font-display text-lg font-semibold tracking-tight">
                {s.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="font-mono text-[11px] text-muted-foreground"
                  >
                    · {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Tarjeta-CTA que rellena la 6ª celda */}
          <motion.a
            href="#contacto"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="group flex flex-col justify-between bg-card p-7 hover:bg-muted/40 transition-colors"
          >
            <div>
              <h4 className="font-display text-lg font-semibold tracking-tight">
                ¿Necesitas algo a la medida?
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Combinamos estos servicios para resolver tu reto específico.
                Cuéntanos qué necesitas.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground">
              Hablemos
              <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5" />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
