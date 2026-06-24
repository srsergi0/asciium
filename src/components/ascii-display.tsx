import React, { memo, useMemo } from "react";
import { getFrameBorderStyle, type FrameVariant } from "../utils/border-image";

function clampWidth(w: number): number {
  return Math.max(12, Math.min(80, w));
}

// ─── ASCIICard ────────────────────────────────────────────────
interface ASCIICardProps {
  children?: React.ReactNode;
  width?: number;
  variant?: "default" | FrameVariant;
  href?: string;
  className?: string;
}

export const ASCIICard = memo(function ASCIICard({
  children,
  width,
  variant = "default",
  href,
  className = "",
}: ASCIICardProps) {
  const Wrapper = href ? "a" : "div";
  const wrapperProps = href ? { href } : ({} as Record<string, unknown>);

  if (variant === "default") {
    return (
      <Wrapper
        {...wrapperProps}
        className={`group block au-box p-5 font-mono transition-all duration-200 hover:border-au-line/45 ${className}`}
        style={{
          contain: "layout style paint",
          ...(width ? { minWidth: `${clampWidth(width)}ch` } : {}),
        }}
      >
        {children}
      </Wrapper>
    );
  }

  // Border-image variants ("frame", "frame-l", etc.)
  const borderStyle = getFrameBorderStyle(variant);
  return (
    <Wrapper
      {...wrapperProps}
      className={`group relative font-mono transition-colors ${className}`}
      style={{
        ...(width ? { minWidth: `${clampWidth(width)}ch` } : {})
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-150 group-hover:opacity-100"
        style={{ ...borderStyle, opacity: 0.5 }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-2" style={{ padding: "16px" }}>
        {children}
      </div>
    </Wrapper>
  );
});

interface ASCIICardNumberProps {
  children: React.ReactNode;
  className?: string;
}

export const ASCIICardNumber = memo(function ASCIICardNumber({
  children,
  className = "",
}: ASCIICardNumberProps) {
  const formatted = typeof children === "number" || (typeof children === "string" && !isNaN(Number(children)))
    ? `[${String(children).padStart(2, "0")}]`
    : children;

  return (
    <div className={`au-number-label mb-3 ${className}`}>
      {formatted}
    </div>
  );
});

interface ASCIICardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const ASCIICardTitle = memo(function ASCIICardTitle({
  children,
  className = "",
}: ASCIICardTitleProps) {
  return (
    <h3 className={`text-lg md:text-xl text-au-fg font-bold mb-1 group-hover:au-glow transition-all ${className}`}>
      {children}
    </h3>
  );
});

interface ASCIICardSubtitleProps {
  children: React.ReactNode;
  className?: string;
}

export const ASCIICardSubtitle = memo(function ASCIICardSubtitle({
  children,
  className = "",
}: ASCIICardSubtitleProps) {
  return (
    <div className={`text-xs text-au-muted mb-4 font-mono ${className}`}>
      {children}
    </div>
  );
});

interface ASCIICardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export const ASCIICardDescription = memo(function ASCIICardDescription({
  children,
  className = "",
}: ASCIICardDescriptionProps) {
  return (
    <p className={`text-sm text-au-muted mt-4 leading-relaxed ${className}`}>
      {children}
    </p>
  );
});

interface ASCIICardTagsProps {
  tags?: string[];
  children?: React.ReactNode;
  className?: string;
}

export const ASCIICardTags = memo(function ASCIICardTags({
  tags,
  children,
  className = "",
}: ASCIICardTagsProps) {
  return (
    <div className={`flex flex-wrap gap-2 mt-5 ${className}`}>
      {tags
        ? tags.map((tag) => (
            <span
              key={tag}
              className="border border-dashed border-au-line/25 px-2 py-0.5 text-[11px] text-au-muted transition-colors group-hover:border-au-line/50 group-hover:text-au-fg"
            >
              {tag}
            </span>
          ))
        : children}
    </div>
  );
});

interface ASCIICardIconProps {
  children: React.ReactNode;
  className?: string;
}

export const ASCIICardIcon = memo(function ASCIICardIcon({
  children,
  className = "",
}: ASCIICardIconProps) {
  return (
    <pre className={`text-au-line/50 text-[9px] sm:text-[10px] leading-tight whitespace-pre my-1 self-start ${className}`}>
      {children}
    </pre>
  );
});

// ─── ASCIICardGrid ────────────────────────────────────────────
interface ASCIICardGridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
}

export const ASCIICardGrid = memo(function ASCIICardGrid({
  children,
  columns = 3,
  className = "",
}: ASCIICardGridProps) {
  const gridClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <div className={`grid ${gridClass} gap-4 ${className}`}>{children}</div>
  );
});

// ─── ASCIITechIcon ────────────────────────────────────────────
interface ASCIITechIconProps {
  name: string;
  icon?: string;
  className?: string;
}

const DEFAULT_ICONS: Record<string, string> = {
  python: `╭──╮\n│Py│\n╰──╯`,
  fastapi: ` ⚡ \n╱──╲\n╲__╱`,
  openai: ` ╭╮ \n╭──╮\n│◉ │\n╰──╯`,
  langchain: `┌∞─┐\n│⧖ │\n└──┘`,
  docker: ` ▃▃ \n▃▃▃▃\n▀▀▀▀`,
  postgresql: `┌──┐\n│🐘│\n└──┘`,
  aws: `  ╱╲ \n ╱☁╲\n╱____╲`,
  vercel: `  ▲  \n ╱ ╲ \n╱___╲`,
  qdrant: ` ┌┐ \n ││ \n └┘ `,
  redis: ` ╭─╮\n │●│\n ╰─╯`,
  pytorch: ` 🔥 \n╱──╲\n╲__╱`,
  typescript: `┌──┐\n│TS│\n└──┘`,
  react: ` ◎ \n~◎~\n ◎ `,
  nodejs: ` ╔═╗\n ║▒║\n ╚═╝`,
  tailwind: ` ～ \n≋≋≋\n ～ `,
  default: `┌──┐\n│░░│\n└──┘`,
};

export const ASCIITechIcon = memo(function ASCIITechIcon({
  name,
  icon,
  className = "",
}: ASCIITechIconProps) {
  const art = icon || DEFAULT_ICONS[name.toLowerCase()] || DEFAULT_ICONS.default;

  return (
    <div className={`text-center group ${className}`}>
      <pre className="text-au-line/50 text-sm leading-tight inline-block text-left transition-colors group-hover:text-au-fg group-hover:au-glow">
        {art}
      </pre>
      <div className="text-xs text-au-muted mt-2 font-mono transition-colors group-hover:text-au-fg">
        {name}
      </div>
    </div>
  );
});

// ─── ASCIITechStack ───────────────────────────────────────────
interface ASCIITechStackProps {
  children?: React.ReactNode;
  className?: string;
  columns?: 4 | 5 | 6 | 7 | 8 | 10;
}

export const ASCIITechStack = memo(function ASCIITechStack({
  children,
  className = "",
  columns = 7,
}: ASCIITechStackProps) {
  const grid = {
    4: "grid-cols-2 sm:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
    6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-6",
    7: "grid-cols-2 sm:grid-cols-4 md:grid-cols-7",
    8: "grid-cols-2 sm:grid-cols-4 md:grid-cols-8",
    10: "grid-cols-2 sm:grid-cols-5 md:grid-cols-10",
  }[columns];

  return (
    <div className={`grid ${grid} gap-6 ${className}`}>
      {children}
    </div>
  );
});

// ─── ASCIIContact ─────────────────────────────────────────────
interface ASCIIContactProps {
  children?: React.ReactNode;
  className?: string;
}

export const ASCIIContact = memo(function ASCIIContact({
  children,
  className = "",
}: ASCIIContactProps) {
  return (
    <div className={`font-mono text-sm space-y-2 ${className}`}>
      {children}
    </div>
  );
});

interface ASCIIContactItemProps {
  label: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export const ASCIIContactItem = memo(function ASCIIContactItem({
  label,
  href,
  children,
  className = "",
}: ASCIIContactItemProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="text-au-muted uppercase text-xs min-w-[80px]">
        {label}
      </span>
      <span className="text-au-line/30">→</span>
      {href ? (
        <a
          href={href}
          className="text-au-fg/80 hover:text-au-fg transition-colors underline-offset-4 hover:underline"
        >
          {children}
        </a>
      ) : (
        <span className="text-au-fg/80">{children}</span>
      )}
    </div>
  );
});

// ─── ASCIIAbout ───────────────────────────────────────────────
interface ASCIIAboutProps {
  lines: string[];
  stats?: { label: string; value: string | number }[];
  skills?: { label: string; value: number }[];
  className?: string;
}

export const ASCIIAbout = memo(function ASCIIAbout({
  lines,
  stats,
  skills,
  className = "",
}: ASCIIAboutProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${className}`}>
      <div className="space-y-3 font-mono text-sm text-au-muted">
        {lines.map((line, i) => (
          <div key={i}>
            <span className="text-au-line/30 mr-2">+</span>
            {line}
          </div>
        ))}
      </div>

      {stats && (
        <div className="au-box p-4 font-mono">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex justify-between text-sm gap-8 ${
                i < stats.length - 1
                  ? "border-b border-dashed border-au-line/10 py-2"
                  : "pt-2"
              }`}
            >
              <span className="text-au-muted uppercase text-xs tracking-wider">
                {stat.label}
              </span>
              <span className="text-au-fg font-bold">{stat.value}</span>
            </div>
          ))}
        </div>
      )}

      {skills && (
        <div className="font-mono text-sm space-y-2" style={{ contain: "layout style paint" }}>
          {skills.map((skill) => {
            const filled = Math.round(skill.value / 100 * 14);
            const bar = "█".repeat(filled) + "░".repeat(14 - filled);
            return (
              <div
                key={skill.label}
                className="flex items-baseline"
                style={{ gap: "1ch" }}
              >
                <span className="text-au-muted truncate" style={{ width: "22ch" }}>
                  {skill.label}
                </span>
                <span className="text-au-line/40 tracking-tight" style={{ width: "16ch" }}>
                  {bar}
                </span>
                <span className="text-au-fg text-xs text-right" style={{ width: "4ch" }}>
                  {skill.value}%
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
});
