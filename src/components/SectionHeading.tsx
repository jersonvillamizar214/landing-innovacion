type Props = {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignment} max-w-2xl`}>
      {(index || eyebrow) && (
        <div className="flex items-center gap-3 mb-5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {index && <span className="section-index text-accent">{index}</span>}
          {index && eyebrow && <span className="rule w-8" />}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-tight leading-[1.08] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
