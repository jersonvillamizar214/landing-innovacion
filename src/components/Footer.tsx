import { Zap } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid sm:grid-cols-3 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/15 ring-1 ring-[var(--accent)]/30">
              <Zap className="h-4 w-4 text-[var(--accent)]" />
            </span>
            <span className="font-display text-lg font-semibold">
              Copower<span className="text-[var(--accent)]">.</span>
              <span className="text-[var(--muted-foreground)] text-sm font-mono ml-1">
                I+D
              </span>
            </span>
          </div>
          <p className="mt-3 text-sm text-[var(--muted-foreground)] max-w-xs">
            Área de Innovación y Desarrollo. Tecnología, energía y datos
            integrados.
          </p>
        </div>

        <div className="text-sm space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Contacto
          </div>
          <p>innovacion@copower.com.co</p>
          <p className="text-[var(--muted-foreground)]">Colombia · Latam</p>
        </div>

        <div className="text-sm space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
            Recursos
          </div>
          <ul className="space-y-1.5 text-[var(--muted-foreground)]">
            <li>
              <a href="#capacidades" className="hover:text-foreground transition">
                Capacidades
              </a>
            </li>
            <li>
              <a href="#laboratorios" className="hover:text-foreground transition">
                Laboratorios IA
              </a>
            </li>
            <li>
              <a href="#casos" className="hover:text-foreground transition">
                Casos
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted-foreground)] font-mono">
        <p>© {year} Copower · Todos los derechos reservados</p>
        <p>v1.0 · build {process.env.NODE_ENV ?? "dev"}</p>
      </div>
    </footer>
  );
}
