import React, { memo, useMemo } from "react";

// ─── 8-row premium ASCII font ─────────────────────────────────
const ASCII_FONT: Record<string, string[]> = {
  A: ["  ████  ", " ██  ██ ", "██    ██", "████████", "██    ██", "██    ██", "██    ██", "        "],
  B: ["███████ ", "██    ██", "██    ██", "███████ ", "██    ██", "██    ██", "███████ ", "        "],
  C: [" ███████", "██      ", "██      ", "██      ", "██      ", "██      ", " ███████", "        "],
  D: ["███████ ", "██    ██", "██    ██", "██    ██", "██    ██", "██    ██", "███████ ", "        "],
  E: ["████████", "██      ", "██      ", "██████  ", "██      ", "██      ", "████████", "        "],
  F: ["████████", "██      ", "██      ", "██████  ", "██      ", "██      ", "██      ", "        "],
  G: [" ███████", "██      ", "██      ", "██  ████", "██    ██", "██    ██", " ███████", "        "],
  H: ["██    ██", "██    ██", "██    ██", "████████", "██    ██", "██    ██", "██    ██", "        "],
  I: ["████████", "   ██   ", "   ██   ", "   ██   ", "   ██   ", "   ██   ", "████████", "        "],
  J: ["████████", "     ██ ", "     ██ ", "     ██ ", "██   ██ ", "██   ██ ", " █████  ", "        "],
  K: ["██    ██", "██   ██ ", "██  ██  ", "█████   ", "██  ██  ", "██   ██ ", "██    ██", "        "],
  L: ["██      ", "██      ", "██      ", "██      ", "██      ", "██      ", "████████", "        "],
  M: ["██    ██", "███  ███", "████████", "████████", "██ ██ ██", "██    ██", "██    ██", "        "],
  N: ["██    ██", "███   ██", "████  ██", "██ ██ ██", "██  ████", "██   ███", "██    ██", "        "],
  O: [" ██████ ", "██    ██", "██    ██", "██    ██", "██    ██", "██    ██", " ██████ ", "        "],
  P: ["███████ ", "██    ██", "██    ██", "███████ ", "██      ", "██      ", "██      ", "        "],
  Q: [" ██████ ", "██    ██", "██    ██", "██    ██", "██ ██ ██", "██   ██ ", " █████ █", "        "],
  R: ["███████ ", "██    ██", "██    ██", "███████ ", "██  ██  ", "██   ██ ", "██    ██", "        "],
  S: [" ███████", "██      ", "██      ", " ██████ ", "      ██", "      ██", "███████ ", "        "],
  T: ["████████", "   ██   ", "   ██   ", "   ██   ", "   ██   ", "   ██   ", "   ██   ", "        "],
  U: ["██    ██", "██    ██", "██    ██", "██    ██", "██    ██", "██    ██", " ██████ ", "        "],
  V: ["██    ██", "██    ██", "██    ██", "██    ██", " ██  ██ ", "  ████  ", "   ██   ", "        "],
  W: ["██    ██", "██    ██", "██ ██ ██", "████████", "████████", "███  ███", "██    ██", "        "],
  X: ["██    ██", " ██  ██ ", "  ████  ", "   ██   ", "  ████  ", " ██  ██ ", "██    ██", "        "],
  Y: ["██    ██", " ██  ██ ", "  ████  ", "   ██   ", "   ██   ", "   ██   ", "   ██   ", "        "],
  Z: ["████████", "     ██ ", "    ██  ", "   ██   ", "  ██    ", " ██     ", "████████", "        "],
  " ": ["        ", "        ", "        ", "        ", "        ", "        ", "        ", "        "],
  "0": [" ██████ ", "██  ████", "██ █████", "████ ██ ", "████  ██", "███   ██", " ██████ ", "        "],
  "1": ["   ██   ", "  ███   ", " ████   ", "   ██   ", "   ██   ", "   ██   ", " ██████ ", "        "],
  "2": [" ██████ ", "██    ██", "     ██ ", "    ██  ", "  ██    ", "██      ", "████████", "        "],
  "3": [" ██████ ", "██    ██", "     ██ ", "  ████  ", "     ██ ", "██    ██", " ██████ ", "        "],
  "4": ["██   ██ ", "██   ██ ", "██   ██ ", "████████", "     ██ ", "     ██ ", "     ██ ", "        "],
  "5": ["████████", "██      ", "███████ ", "     ██ ", "     ██ ", "██    ██", " ██████ ", "        "],
  "6": [" ██████ ", "██      ", "███████ ", "██    ██", "██    ██", "██    ██", " ██████ ", "        "],
  "7": ["████████", "     ██ ", "    ██  ", "   ██   ", "  ██    ", " ██     ", "██      ", "        "],
  "8": [" ██████ ", "██    ██", " ██████ ", "██    ██", "██    ██", "██    ██", " ██████ ", "        "],
  "9": [" ██████ ", "██    ██", "██    ██", " ███████", "     ██ ", "    ██  ", " ████   ", "        "],
};

interface ASCIIArtTextProps {
  text: string;
  className?: string;
  glow?: boolean;
}

export const ASCIIArtText = memo(function ASCIIArtText({
  text,
  className = "",
  glow = false,
}: ASCIIArtTextProps) {
  const rows = useMemo(() => {
    const chars = text.toUpperCase().split("");
    const out: string[] = Array(8).fill("");
    chars.forEach((char) => {
      const glyph = ASCII_FONT[char] || ASCII_FONT[" "];
      glyph.forEach((line, i) => {
        out[i] += line + " ";
      });
    });
    return out;
  }, [text]);

  return (
    <pre
      className={`font-mono text-au-line leading-[0.95] select-none whitespace-pre ${
        glow ? "au-glow" : ""
      } ${className}`}
      aria-label={text}
    >
      {rows.join("\n")}
    </pre>
  );
});

// ─── ASCII Dot Art (procedural pattern) ───────────────────────
interface ASCIIDotArtProps {
  seed?: string;
  width?: number;
  height?: number;
  chars?: string;
  className?: string;
}

export const ASCIIDotArt = memo(function ASCIIDotArt({
  seed = "ascii",
  width = 40,
  height = 20,
  chars = ".:·∙*#@%&",
  className = "",
}: ASCIIDotArtProps) {
  const lines = useMemo(() => {
    const out: string[] = [];
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }

    for (let y = 0; y < height; y++) {
      let line = "";
      for (let x = 0; x < width; x++) {
        hash = (hash * 16807 + x * 31 + y * 17) & 0x7fffffff;
        const idx = hash % chars.length;
        const opacity = (hash % 100) / 100;
        line += opacity > 0.25 ? chars[idx] : " ";
      }
      out.push(line);
    }
    return out;
  }, [seed, width, height, chars]);

  return (
    <pre
      className={`font-mono text-xs text-au-line/30 leading-tight select-none ${className}`}
      aria-hidden="true"
    >
      {lines.join("\n")}
    </pre>
  );
});

// ─── ASCII Portrait (high-density circular procedural art) ──────
interface ASCIIPortraitProps {
  seed?: string;
  width?: number;
  height?: number;
  chars?: string;
  className?: string;
}

export const ASCIIPortrait = memo(function ASCIIPortrait({
  seed = "sergio-lazaro",
  width = 80,
  height = 80,
  chars = ".:·∙*#@%&",
  className = "",
}: ASCIIPortraitProps) {
  const art = useMemo(() => {
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(cx, cy) * 0.92;
    const out: string[] = [];
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }

    for (let y = 0; y < height; y++) {
      let line = "";
      for (let x = 0; x < width; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > radius) {
          line += " ";
          continue;
        }
        // normalized distance: 0 center → 1 edge
        const t = dist / radius;
        hash = (hash * 16807 + x * 13 + y * 7) & 0x7fffffff;
        const n = hash / 0x7fffffff;
        // bias density toward center to suggest facial structure
        const density = (1 - t) * 0.85 + 0.1;
        const value = n * density;
        const idx = Math.floor(value * chars.length);
        line += chars[Math.min(idx, chars.length - 1)];
      }
      out.push(line);
    }
    return out;
  }, [seed, width, height, chars]);

  return (
    <pre
      className={`font-mono text-[5px] sm:text-[6px] md:text-[7px] leading-[0.75] text-au-line/45 select-none whitespace-pre ${className}`}
      aria-hidden="true"
    >
      {art.join("\n")}
    </pre>
  );
});

// ─── ASCII Orbital Rings ──────────────────────────────────────
interface ASCIIOrbitalRingsProps {
  count?: number;
  className?: string;
}

export const ASCIIOrbitalRings = memo(function ASCIIOrbitalRings({
  count = 3,
  className = "",
}: ASCIIOrbitalRingsProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const size = 70 + i * 30;
        const duration = 12 + i * 5;
        const delay = i * -3;
        return (
          <div
            key={i}
            className="absolute rounded-full border border-dashed border-au-line/20"
            style={{
              width: `${size}%`,
              height: `${size}%`,
              animation: `spin ${duration}s linear infinite`,
              animationDelay: `${delay}s`,
              transform: `rotateX(${60 + i * 5}deg) rotateY(${15 + i * 8}deg)`,
            }}
          />
        );
      })}
    </div>
  );
});

// ─── ASCII Floating Panels ────────────────────────────────────
interface PanelItem {
  label: string;
  value: string;
}

interface ASCIIFloatingPanelsProps {
  panels: PanelItem[];
  className?: string;
}

export const ASCIIFloatingPanels = memo(function ASCIIFloatingPanels({
  panels,
  className = "",
}: ASCIIFloatingPanelsProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {panels.map((panel, i) => (
        <div
          key={i}
          className="absolute font-mono text-[10px] leading-tight border border-au-line/20 bg-au-surface/80 p-2 backdrop-blur-sm"
          style={{
            top: i === 0 ? "8%" : i === 1 ? "22%" : "72%",
            right: i === 0 ? "4%" : i === 1 ? "12%" : "6%",
            contain: "layout style paint",
          }}
        >
          <div className="text-au-muted/70 uppercase tracking-wider">{panel.label}</div>
          <div className="text-au-fg mt-0.5">{panel.value}</div>
        </div>
      ))}
    </div>
  );
});

// ─── ASCII Decorative Line ────────────────────────────────────
interface ASCIILineProps {
  width?: number;
  style?: "solid" | "double" | "dots" | "arrows" | "mixed";
  className?: string;
}

export const ASCIILine = memo(function ASCIILine({
  width = 60,
  style = "solid",
  className = "",
}: ASCIILineProps) {
  const char = useMemo(() => {
    const patterns: Record<string, string> = {
      solid: "─",
      double: "═",
      dots: "· · · ",
      arrows: "──►──►──►",
      mixed: "─·─·─·─·─",
    };
    return patterns[style];
  }, [style]);

  const repeat = style === "dots" || style === "arrows" || style === "mixed"
    ? Math.ceil(width / char.length)
    : width;

  return (
    <div
      className={`font-mono text-au-line/20 overflow-hidden whitespace-nowrap ${className}`}
      aria-hidden="true"
    >
      {char.repeat(repeat).slice(0, width)}
    </div>
  );
});

// ─── ASCII Corner Decoration ──────────────────────────────────
interface ASCIICornerProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  size?: number;
  className?: string;
}

export const ASCIICorner = memo(function ASCIICorner({
  position = "top-left",
  size = 5,
  className = "",
}: ASCIICornerProps) {
  const corners = useMemo(() => ({
    "top-left": "┌" + "─".repeat(size - 1) + "\n" + "│",
    "top-right": "─".repeat(size - 1) + "┐\n" + " ".repeat(size - 1) + "│",
    "bottom-left": "│\n└" + "─".repeat(size - 1),
    "bottom-right": " ".repeat(size - 1) + "│\n" + "─".repeat(size - 1) + "┘",
  }), [size]);

  return (
    <pre className={`font-mono text-xs text-au-line/30 ${className}`}>
      {corners[position]}
    </pre>
  );
});
