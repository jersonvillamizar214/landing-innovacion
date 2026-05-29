"use client";

import { useState } from "react";
import { ArrowRight, Send } from "lucide-react";

export function CTAContact() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setTimeout(() => {
      setPending(false);
      setSubmitted(true);
    }, 900);
  }

  return (
    <section
      id="contacto"
      className="relative py-24 sm:py-32 border-t border-border"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span className="rule w-8" />
            Contacto
          </div>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance leading-[1.05]">
            Cuéntanos tu reto.
            <br />
            <span className="text-accent">Respondemos en 24 horas.</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
            Un líder técnico revisa cada mensaje y te responde con una primera
            aproximación al alcance, sin compromiso.
          </p>
          <div className="mt-8 space-y-1 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Escríbenos directo
            </div>
            <a
              href="mailto:innovacion@copower.com.co"
              className="text-foreground hover:text-accent transition-colors"
            >
              innovacion@copower.com.co
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="rounded-2xl border border-live/30 bg-live/5 px-6 py-10 text-center">
            <div className="font-display text-2xl font-semibold">
              Mensaje recibido ✓
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Te contactaremos en menos de 24 horas hábiles.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3">
            <input
              required
              name="nombre"
              placeholder="Nombre"
              className="rounded-lg border border-border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            />
            <input
              required
              name="empresa"
              placeholder="Empresa"
              className="rounded-lg border border-border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Email corporativo"
              className="sm:col-span-2 rounded-lg border border-border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            />
            <textarea
              required
              name="mensaje"
              placeholder="Cuéntanos del proyecto: industria, objetivos, plazos…"
              rows={4}
              className="sm:col-span-2 rounded-lg border border-border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={pending}
              className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition disabled:opacity-60"
            >
              {pending ? (
                <>
                  Enviando…
                  <Send className="h-4 w-4 animate-pulse" />
                </>
              ) : (
                <>
                  Enviar mensaje
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
