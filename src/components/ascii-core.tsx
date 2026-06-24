import React, { memo } from "react";
import { getFrameBorderStyle, type FrameVariant } from "../utils/border-image";

type BorderStyle = "solid" | "double" | "dashed" | "dots";
type BorderStyleOrFrame = BorderStyle | FrameVariant;

const borderClass: Record<BorderStyle, { wrap: string; body: string }> = {
  solid:  { wrap: "au-border-solid",  body: "au-border-solid-body" },
  double: { wrap: "au-border-double", body: "au-border-double-body" },
  dashed: { wrap: "au-border-dashed", body: "au-border-dashed-body" },
  dots:   { wrap: "au-border-dots",   body: "au-border-dots-body" },
};

// ─── ASCIIBorder ──────────────────────────────────────────────
interface ASCIIBorderProps {
  children: React.ReactNode;
  style?: BorderStyleOrFrame;
  className?: string;
  glow?: boolean;
  padding?: string;
}

export const ASCIIBorder = memo(function ASCIIBorder({
  children,
  style = "frame-l",
  className = "",
  glow = false,
  padding = "1rem",
}: ASCIIBorderProps) {
  if (style === "frame" || style === "frame-l") {
    return (
      <div
        className={`text-au-line/50 ${glow ? "hover:text-au-fg/80" : ""} ${className}`}
        style={{ ...getFrameBorderStyle(style), padding }}
      >
        {children}
      </div>
    );
  }
  const cls = borderClass[style];
  return (
    <div className={`${cls.wrap} ${glow ? "au-border-glow-utility" : ""} ${className}`}>
      <div className={cls.body} style={{ padding }}>
        {children}
      </div>
    </div>
  );
});

// ─── ASCIIBox ─────────────────────────────────────────────────
interface ASCIIBoxProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  variant?: BorderStyleOrFrame | "terminal" | "highlight";
  glow?: boolean;
}

const legacyBoxStyles: Record<string, string> = {
  terminal: "au-terminal",
  highlight: "au-surface-elevated au-border-glow-utility",
};

export const ASCIIBox = memo(function ASCIIBox({
  children,
  title,
  className = "",
  variant = "frame-l",
  glow = false,
}: ASCIIBoxProps) {
  if (variant === "frame" || variant === "frame-l") {
    return (
      <div
        className={`text-au-line/50 ${glow ? "hover:text-au-fg/80" : ""} ${className}`}
        style={{ ...getFrameBorderStyle(variant), padding: "12px" }}
      >
        {title && (
          <div className="border-b border-dashed border-au-line/15 px-1 pb-2 mb-2 text-xs font-mono text-au-muted">
            {title}
          </div>
        )}
        {children}
      </div>
    );
  }
  if (variant in legacyBoxStyles) {
    const cls = legacyBoxStyles[variant];
    return (
      <div className={`${cls} ${className}`}>
        {title && (
          <div className="border-b border-dashed border-au-line/15 px-4 py-2 text-xs font-mono text-au-muted">
            {title}
          </div>
        )}
        <div className="p-4">{children}</div>
      </div>
    );
  }
  const cls = borderClass[variant as BorderStyle];
  return (
    <div className={`${cls.wrap} ${glow ? "au-border-glow-utility" : ""} ${className}`}>
      <div className={cls.body}>
        {title && (
          <div className="border-b border-au-line/15 px-4 py-2 text-xs font-mono text-au-muted">
            {title}
          </div>
        )}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
});

export const ASCIIBorderSVG = ASCIIBorder;
export const ASCIIBoxSVG = ASCIIBox;

// ─── ASCIIDivider ─────────────────────────────────────────────
interface ASCIIDividerProps {
  label?: string;
  width?: number;
  char?: string;
  className?: string;
  variant?: "line" | "section" | "comment";
}

export const ASCIIDivider = memo(function ASCIIDivider({
  label,
  width = 60,
  char = "─",
  className = "",
  variant = "line",
}: ASCIIDividerProps) {
  if (variant === "section" && label) {
    return (
      <div className={`au-section-divider ${className}`}>
        <span className="uppercase tracking-widest text-au-fg">{label}</span>
        <span
          className="flex-1 text-au-line/30 overflow-hidden whitespace-nowrap"
          aria-hidden="true"
        >
          {char.repeat(Math.max(0, width - label.length - 4))}
        </span>
      </div>
    );
  }
  if (variant === "comment" && label) {
    return (
      <div className={`font-mono text-xs text-au-muted/60 ${className}`}>
        {"// "}{label}{" "}{char.repeat(Math.max(0, width - label.length - 4))}
      </div>
    );
  }
  return (
    <div
      className={`font-mono text-au-line/20 overflow-hidden whitespace-nowrap ${className}`}
      role="separator"
      aria-hidden="true"
    >
      {char.repeat(Math.max(0, width))}
    </div>
  );
});

// ─── ASCIICursor ──────────────────────────────────────────────
interface ASCIICursorProps {
  variant?: "block" | "underscore" | "pipe";
  className?: string;
}

export const ASCIICursor = memo(function ASCIICursor({
  variant = "block",
  className = "",
}: ASCIICursorProps) {
  const cursor = { block: "█", underscore: "_", pipe: "│" }[variant];
  return (
    <span
      className={`au-cursor ${className}`}
      aria-hidden="true"
    >
      {cursor}
    </span>
  );
});

// ─── ASCIITag ─────────────────────────────────────────────────
interface ASCIITagProps {
  children: React.ReactNode;
  variant?: "default" | "filled" | "outline";
  className?: string;
}

export const ASCIITag = memo(function ASCIITag({
  children,
  variant = "default",
  className = "",
}: ASCIITagProps) {
  const v = {
    default: "border-dashed border border-au-line/35 text-au-fg/85",
    filled: "bg-au-line/10 border-dashed border border-au-line/50 text-au-fg",
    outline: "border-dashed border border-au-line/20 text-au-muted",
  }[variant];
  return (
    <span className={`au-tag ${v} ${className}`}>
      {children}
    </span>
  );
});

// ─── ASCIINumberLabel ─────────────────────────────────────────
interface ASCIINumberLabelProps {
  number: number | string;
  className?: string;
}

export const ASCIINumberLabel = memo(function ASCIINumberLabel({
  number,
  className = "",
}: ASCIINumberLabelProps) {
  return (
    <span className={`au-number-label ${className}`}>
      [{String(number).padStart(2, "0")}]
    </span>
  );
});

// ─── ASCIIComment ─────────────────────────────────────────────
interface ASCIICommentProps {
  children: React.ReactNode;
  className?: string;
}

export const ASCIIComment = memo(function ASCIIComment({
  children,
  className = "",
}: ASCIICommentProps) {
  return (
    <span className={`font-mono text-au-muted/50 ${className}`}>
      {"// "}{children}
    </span>
  );
});
