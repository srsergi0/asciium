import React, { memo, useMemo } from "react";
import { getFrameBorderStyle, type FrameVariant } from "../utils/border-image";

interface ASCIIFrameProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "span" | "section" | "article" | "nav" | "a" | "button";
  href?: string;
  padding?: string;
  minWidth?: string;
  variant?: FrameVariant;
  dim?: number;
}

export const ASCIIFrame = memo(function ASCIIFrame({
  children,
  className = "",
  as: Tag = "div",
  href,
  padding = "12px",
  minWidth,
  variant = "frame",
  dim = 0.5,
}: ASCIIFrameProps) {
  const style = useMemo(() => getFrameBorderStyle(variant), [variant]);
  const Wrapper = href ? "a" : Tag;
  const extraProps = href ? { href } : ({} as Record<string, unknown>);

  return (
    <Wrapper
      {...extraProps}
      className={`group relative font-mono ${className}`}
      style={{ minWidth }}
    >
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-150 group-hover:opacity-100"
        style={{ ...style, opacity: dim, padding: 0 }}
        aria-hidden="true"
      />
      <div className="relative" style={{ padding }}>
        {children}
      </div>
    </Wrapper>
  );
});
