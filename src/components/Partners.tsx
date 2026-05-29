import { partners } from "@/lib/data";

export function Partners() {
  const doubled = [...partners, ...partners];
  return (
    <section id="partners" className="relative py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
          Partners y convenios internacionales
        </p>
        <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
          Trabajamos con quienes definen el estado del arte global.
        </h2>
      </div>

      <div className="mt-10 relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex w-max animate-marquee">
          {doubled.map((p, i) => (
            <div
              key={`${p}-${i}`}
              className="mx-8 flex h-14 items-center"
              aria-hidden={i >= partners.length}
            >
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--muted-foreground)]/70 hover:text-foreground transition-colors whitespace-nowrap">
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-[var(--muted-foreground)]">
        * Logos representativos. Lista completa disponible bajo solicitud.
      </p>
    </section>
  );
}
