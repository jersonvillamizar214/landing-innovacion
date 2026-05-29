import { navLinks } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid sm:grid-cols-3 gap-10 items-start">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-semibold tracking-tight">
              COPOWER
            </span>
            <span className="text-muted-foreground text-xs font-mono tracking-wider">
              I+D
            </span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Área de Innovación y Desarrollo. Tecnología, energía y datos que se
            demuestran.
          </p>
        </div>

        <div className="text-sm space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Contacto
          </div>
          <a
            href="mailto:innovacion@copower.com.co"
            className="block hover:text-accent transition-colors"
          >
            innovacion@copower.com.co
          </a>
          <p className="text-muted-foreground">Colombia · Latam</p>
        </div>

        <div className="text-sm space-y-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Navegación
          </div>
          <ul className="space-y-1.5 text-muted-foreground">
            {navLinks.slice(0, 4).map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-foreground transition">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-mono">
        <p>© {year} Copower · Todos los derechos reservados</p>
        <p>Innovación y Desarrollo</p>
      </div>
    </footer>
  );
}
