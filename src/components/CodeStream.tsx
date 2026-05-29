"use client";

import { useEffect, useState } from "react";

type Tok = { t: string; c?: "kw" | "str" | "fn" | "num" | "com" };

/* Líneas cortas (caben en una columna estrecha) que se teclean hacia abajo. */
const lines: Tok[][] = [
  [{ t: "// edge · solar-01", c: "com" }],
  [
    { t: "const", c: "kw" },
    { t: " p = " },
    { t: "connect", c: "fn" },
    { t: "();" },
  ],
  [
    { t: "p.", c: undefined },
    { t: "on", c: "fn" },
    { t: "(" },
    { t: "'kW'", c: "str" },
    { t: ", f)" },
  ],
  [
    { t: "  store." },
    { t: "push", c: "fn" },
    { t: "(kW)" },
  ],
  [
    { t: "  if", c: "kw" },
    { t: " (kW>" },
    { t: "1.4", c: "num" },
    { t: ")" },
  ],
  [
    { t: "    optimize", c: "fn" },
    { t: "()" },
  ],
  [],
  [
    { t: "ai." },
    { t: "forecast", c: "fn" },
    { t: "(" },
    { t: "'48h'", c: "str" },
    { t: ")" },
  ],
  [
    { t: "render", c: "fn" },
    { t: "(pred)" },
  ],
  [{ t: "// uptime 99.99%", c: "com" }],
];

const colorClass: Record<NonNullable<Tok["c"]>, string> = {
  kw: "text-accent",
  str: "text-solar",
  fn: "text-live",
  num: "text-solar",
  com: "text-muted-foreground/50 italic",
};

const lineLength = (tokens: Tok[]) => tokens.reduce((a, t) => a + t.t.length, 0);

function renderTokens(tokens: Tok[], reveal: number) {
  let remaining = reveal;
  return tokens.map((tok, i) => {
    if (remaining <= 0) return null;
    const text = tok.t.slice(0, remaining);
    remaining -= tok.t.length;
    return (
      <span key={i} className={tok.c ? colorClass[tok.c] : "text-foreground/70"}>
        {text}
      </span>
    );
  });
}

export function CodeStream() {
  const [done, setDone] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    const current = lines[done];
    if (!current) {
      const r = setTimeout(() => {
        setDone(0);
        setChars(0);
      }, 2200);
      return () => clearTimeout(r);
    }
    const len = lineLength(current);
    if (chars < len) {
      const id = setTimeout(() => setChars((c) => c + 1), 30 + Math.random() * 55);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setDone((d) => d + 1);
      setChars(0);
    }, 260);
    return () => clearTimeout(id);
  }, [done, chars]);

  const rowCount = Math.min(done + 1, lines.length);

  return (
    <div
      className="h-full overflow-hidden font-mono text-[12px] leading-7"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 82%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 14%, black 82%, transparent 100%)",
      }}
    >
      <div className="flex h-full flex-col justify-center">
        {Array.from({ length: rowCount }, (_, i) => {
          const isCurrent = i === done;
          const reveal = isCurrent ? chars : lineLength(lines[i]);
          return (
            <div key={i} className="whitespace-pre">
              {lines[i].length === 0 ? " " : renderTokens(lines[i], reveal)}
              {isCurrent && (
                <span className="inline-block w-[6px] h-[13px] -mb-[1px] ml-px bg-accent animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
