"use client";

import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { navLinks } from "@/lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/15 ring-1 ring-[var(--accent)]/30">
            <Zap className="h-4 w-4 text-[var(--accent)]" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Copower<span className="text-[var(--accent)]">.</span>
            <span className="text-[var(--muted-foreground)] text-sm font-mono ml-1">
              I+D
            </span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[var(--muted-foreground)] hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contacto"
            className="rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition"
          >
            Hablemos
          </a>
        </div>

        <button
          aria-label="Abrir menú"
          className="md:hidden p-2 rounded-md hover:bg-[var(--muted)]"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-background/95 backdrop-blur-xl">
          <ul className="px-5 py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block py-2 text-sm text-[var(--muted-foreground)]"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium text-center"
            >
              Hablemos
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}
