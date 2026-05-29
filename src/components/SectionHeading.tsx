type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]`}
        >
          <span className="h-px w-6 bg-[var(--accent)]" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[var(--muted-foreground)] text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
