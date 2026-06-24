import React, { memo } from "react";
import { ASCIICursor } from "./ascii-core";

// ─── NavItem type ─────────────────────────────────────────────
interface NavItem {
  label: string;
  href: string;
  number?: number;
}

// ─── ASCIINav ─────────────────────────────────────────────────
interface ASCIINavProps {
  items: NavItem[];
  brand?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  heightClass?: string;
}

export const ASCIINav = memo(function ASCIINav({
  items,
  brand,
  action,
  className = "",
  heightClass = "h-20",
}: ASCIINavProps) {
  return (
    <nav
      className={`sticky top-0 z-50 flex items-center justify-between border-b border-dashed border-au-line/15 bg-au-bg/90 backdrop-blur-sm px-6 ${heightClass} ${className}`}
      style={{ contain: "layout style paint" }}
    >
      {brand ? (
        <div className="font-mono text-au-fg">{brand}</div>
      ) : (
        <div className="font-mono text-au-fg text-sm">
          <pre className="leading-none text-[10px] text-au-line">
            {"+----+\n| SL |\n+----+"}
          </pre>
        </div>
      )}

      <div className="hidden md:flex items-center gap-8">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="group font-mono text-xs tracking-wider text-au-muted transition-colors hover:text-au-fg"
          >
            {item.number !== undefined && (
              <span className="text-au-line/40 mr-1 group-hover:text-au-line/70 transition-colors">
                [{String(item.number).padStart(2, "0")}]
              </span>
            )}
            {item.label.toUpperCase()}
          </a>
        ))}
      </div>

      <div className="font-mono text-au-fg text-sm flex items-center gap-1">
        <span className="text-au-muted">&gt;</span>
        {action ?? <ASCIICursor variant="underscore" />}
      </div>
    </nav>
  );
});

// ─── ASCIIHero ────────────────────────────────────────────────
interface ASCIIHeroProps {
  title?: string;
  subtitle?: string;
  prompt?: string;
  description?: string;
  cta?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  lineNumbers?: boolean;
  lineCount?: number;
}

export const ASCIIHero = memo(function ASCIIHero({
  title,
  subtitle,
  prompt,
  description,
  cta,
  children,
  className = "",
  lineNumbers = false,
  lineCount = 25,
}: ASCIIHeroProps) {
  return (
    <div className={`relative min-h-[80vh] flex items-center ${className}`}>
      {lineNumbers && (
        <div
          className="absolute left-0 top-0 h-full font-mono text-xs text-au-line/15 pr-4 select-none hidden sm:block"
          aria-hidden="true"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} className="text-right leading-6">
              {String(i + 1).padStart(2, "0")}
            </div>
          ))}
        </div>
      )}

      <div className={lineNumbers ? "pl-8 sm:pl-12 w-full" : "w-full"}>
        {prompt && (
          <div className="font-mono text-sm text-au-muted mb-6">
            <span className="text-au-line/40">{"> "}</span>
            {prompt}
          </div>
        )}

        {title && (
          <h1 className="font-mono text-5xl md:text-7xl lg:text-8xl font-bold text-au-fg tracking-tight mb-4 leading-none">
            {title}
          </h1>
        )}

        {subtitle && (
          <p className="font-mono text-au-fg/70 text-sm md:text-base tracking-[0.4em] uppercase mb-6">
            {subtitle}
          </p>
        )}

        {description && (
          <p className="font-mono text-au-muted text-sm md:text-base max-w-md leading-relaxed mb-8">
            {description}
          </p>
        )}

        {cta && <div className="mt-6">{cta}</div>}
        {children}
      </div>
    </div>
  );
});

// ─── ASCIIPrompt ──────────────────────────────────────────────
interface ASCIIPromptProps {
  command?: string;
  children?: React.ReactNode;
  showCursor?: boolean;
  variant?: "input" | "output" | "multi";
  className?: string;
}

export const ASCIIPrompt = memo(function ASCIIPrompt({
  command,
  children,
  showCursor = true,
  variant = "input",
  className = "",
}: ASCIIPromptProps) {
  if (variant === "multi") {
    return (
      <div className={`font-mono text-sm space-y-1 ${className}`}>
        {command && (
          <div>
            <span className="text-au-line/40">{"> "}</span>
            <span className="text-au-fg">{command}</span>
            {showCursor && <ASCIICursor variant="block" className="text-au-fg" />}
          </div>
        )}
        {children && (
          <div className="text-au-muted pl-4">{children}</div>
        )}
      </div>
    );
  }

  if (variant === "output") {
    return (
      <div className={`font-mono text-sm text-au-muted ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <div className={`font-mono text-sm ${className}`}>
      <span className="text-au-line/40">{"> "}</span>
      <span className="text-au-fg">{command}</span>
      {showCursor && <ASCIICursor variant="block" className="text-au-fg" />}
    </div>
  );
});

// ─── ASCIIFooter ──────────────────────────────────────────────
interface ASCIIFooterProps {
  brand?: string;
  year?: number;
  right?: React.ReactNode;
  className?: string;
}

export const ASCIIFooter = memo(function ASCIIFooter({
  brand = "ASCII UI",
  year = new Date().getFullYear(),
  right,
  className = "",
}: ASCIIFooterProps) {
  return (
    <footer
      className={`border-t border-dashed border-au-line/15 px-6 py-4 font-mono text-xs text-au-muted/60 flex items-center justify-between ${className}`}
      style={{ contain: "layout style paint" }}
    >
      <span>
        © {year} {brand}
      </span>
      {right && <div>{right}</div>}
    </footer>
  );
});
