import { partners, certifications } from "@/lib/data";

export function Partners() {
  return (
    <section className="relative py-20 border-t border-border bg-muted/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <p className="text-center font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Partners internacionales
        </p>

        {/* Grilla estática: todos los partners visibles al instante */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
          {partners.map((p) => (
            <div
              key={p}
              className="flex items-center justify-center bg-card py-6 px-4"
            >
              <span className="font-display text-base sm:text-lg font-medium tracking-tight text-muted-foreground/80 text-center">
                {p}
              </span>
            </div>
          ))}
        </div>

        {/* Certificaciones */}
        <p className="mt-12 text-center font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Certificaciones
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {certifications.map((c) => (
            <span
              key={c}
              className="rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
