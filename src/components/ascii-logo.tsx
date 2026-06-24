import React, { memo, useMemo } from "react";

// ─── ASCII Logo Box ───────────────────────────────────────────
interface ASCIILogoBoxProps {
  text: string;
  width?: number;
  className?: string;
}

export const ASCIILogoBox = memo(function ASCIILogoBox({
  text,
  width,
  className = "",
}: ASCIILogoBoxProps) {
  const art = useMemo(() => {
    const inner = width ? Math.max(text.length, width - 2) : text.length;
    const padLeft = Math.floor((inner - text.length) / 2);
    const padRight = inner - text.length - padLeft;
    const line = "|" + " ".repeat(padLeft) + text + " ".repeat(padRight) + "|";
    const border = "+" + "-".repeat(inner) + "+";
    return [border, line, border].join("\n");
  }, [text, width]);

  return (
    <pre
      className={`font-mono text-au-line/70 leading-none select-none whitespace-pre ${className}`}
      aria-label={text}
    >
      {art}
    </pre>
  );
});

// ─── ASCII Logo Card ──────────────────────────────────────────
interface LogoItem {
  name: string;
  text?: string;
  href?: string;
}

interface ASCIILogoCardProps extends LogoItem {
  className?: string;
}

export const ASCIILogoCard = memo(function ASCIILogoCard({
  name,
  text,
  href,
  className = "",
}: ASCIILogoCardProps) {
  const display = text ?? name.slice(0, 2).toUpperCase();
  const Wrapper = href ? "a" : "div";
  const wrapperProps = href ? { href } : ({} as Record<string, unknown>);

  return (
    <Wrapper
      {...wrapperProps}
      className={`group flex flex-col items-center justify-center gap-3 au-box p-5 transition-all duration-200 hover:border-au-line/45 hover:au-border-glow-utility ${className}`}
      style={{ contain: "layout style paint" }}
    >
      <ASCIILogoBox
        text={display}
        className="text-xs sm:text-sm transition-colors group-hover:text-au-fg group-hover:au-glow"
      />
      <span className="font-mono text-xs text-au-muted transition-colors group-hover:text-au-fg">
        {name}
      </span>
    </Wrapper>
  );
});

// ─── ASCII Logo Grid (auto-magic) ─────────────────────────────
interface ASCIILogoGridProps {
  items: LogoItem[];
  columns?: 2 | 3 | 4 | 5 | 6 | 7 | 8;
  className?: string;
}

export const ASCIILogoGrid = memo(function ASCIILogoGrid({
  items,
  columns = 4,
  className = "",
}: ASCIILogoGridProps) {
  const gridClass = useMemo(() => {
    const map: Record<number, string> = {
      2: "grid-cols-2",
      3: "grid-cols-2 sm:grid-cols-3",
      4: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4",
      5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
      6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-6",
      7: "grid-cols-2 sm:grid-cols-4 md:grid-cols-7",
      8: "grid-cols-2 sm:grid-cols-4 md:grid-cols-8",
    };
    return map[columns];
  }, [columns]);

  return (
    <div className={`grid ${gridClass} gap-4 ${className}`}>
      {items.map((item) => (
        <ASCIILogoCard key={item.name} {...item} />
      ))}
    </div>
  );
});
