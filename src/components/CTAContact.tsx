"use client";

import { useState } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";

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
      className="relative py-24 sm:py-32 border-y border-[var(--border)] overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-grid bg-radial-fade opacity-60" />
      <div className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[900px] rounded-full bg-[var(--accent)]/15 blur-3xl" />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)]/60 backdrop-blur px-3 py-1 text-xs font-mono text-[var(--muted-foreground)]">
          <Mail className="h-3 w-3 text-[var(--accent)]" />
          Hablemos
        </div>
        <h2 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
          Cuéntanos tu reto.{" "}
          <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--renewable)] bg-clip-text text-transparent">
            Volvemos en 24 horas.
          </span>
        </h2>
        <p className="mt-5 text-[var(--muted-foreground)] text-pretty">
          Comparte un par de detalles. Un líder técnico revisa cada mensaje y te
          responde con una primera aproximación al alcance.
        </p>

        {submitted ? (
          <div className="mt-10 rounded-2xl border border-[var(--renewable)]/30 bg-[var(--renewable)]/5 px-6 py-8">
            <div className="font-display text-xl font-semibold">
              Mensaje recibido ✓
            </div>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Te contactaremos en menos de 24 horas hábiles.
            </p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-10 grid sm:grid-cols-2 gap-3 text-left"
          >
            <input
              required
              name="nombre"
              placeholder="Nombre"
              className="rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-4 py-3 text-sm placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <input
              required
              name="empresa"
              placeholder="Empresa"
              className="rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-4 py-3 text-sm placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Email corporativo"
              className="sm:col-span-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-4 py-3 text-sm placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <textarea
              required
              name="mensaje"
              placeholder="Cuéntanos del proyecto: industria, objetivos, plazos…"
              rows={4}
              className="sm:col-span-2 rounded-lg border border-[var(--border)] bg-[var(--card)]/70 px-4 py-3 text-sm placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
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
            <p className="sm:col-span-2 text-center text-[11px] text-[var(--muted-foreground)] font-mono">
              o escríbenos directo a innovacion@copower.com.co
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
