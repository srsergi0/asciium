import plugin from "tailwindcss/plugin";

const asciiPlugin = plugin(
  function ({ addUtilities, addComponents, theme }) {
    // ─── Font utility ───────────────────────────────────────
    addUtilities({
      ".font-mono-ascii": {
        fontFamily:
          '"IBM Plex Mono", "Fira Code", "JetBrains Mono", "Cascadia Code", ui-monospace, monospace',
      },
    });

    // ─── Legacy border utilities (now mapped to monochrome) ─
    addComponents({
      ".ascii-border": {
        border: `1px solid ${theme("colors.neutral.500")}`,
        position: "relative",
      },
      ".ascii-border-double": {
        border: `2px solid ${theme("colors.neutral.500")}`,
        position: "relative",
      },
      ".ascii-border-dashed": {
        border: `1px dashed ${theme("colors.neutral.500")}`,
        position: "relative",
      },
      ".ascii-border-t": {
        borderTop: `1px solid ${theme("colors.neutral.500")}`,
      },
      ".ascii-border-b": {
        borderBottom: `1px solid ${theme("colors.neutral.500")}`,
      },
      ".ascii-border-l": {
        borderLeft: `1px solid ${theme("colors.neutral.500")}`,
      },
      ".ascii-border-r": {
        borderRight: `1px solid ${theme("colors.neutral.500")}`,
      },
      ".ascii-border-tb": {
        borderTop: `1px solid ${theme("colors.neutral.500")}`,
        borderBottom: `1px solid ${theme("colors.neutral.500")}`,
        borderLeft: "none",
        borderRight: "none",
      },
    });

    // ─── Cursor components ──────────────────────────────────
    addComponents({
      ".ascii-cursor": {
        "&::after": {
          content: '"█"',
          animation: "au-blink 1.1s step-end infinite",
        },
      },
      ".ascii-cursor-block": {
        "&::after": {
          content: '"█"',
          animation: "au-blink 1.1s step-end infinite",
          marginLeft: "2px",
        },
      },
      ".ascii-cursor-underscore": {
        "&::after": {
          content: '"_"',
          animation: "au-blink 1.1s step-end infinite",
        },
      },
    });

    // ─── Progress / ASCII typography ────────────────────────
    addComponents({
      ".ascii-progress": {
        fontFamily: "monospace",
        letterSpacing: "0.05em",
        whiteSpace: "nowrap",
      },
    });

    // ─── Glow effects (terminal-safe: color only) ──────────────
    addUtilities({
      ".text-glow-green": {
        color: theme("colors.neutral.100"),
      },
      ".text-glow-green-strong": {
        color: theme("colors.neutral.100"),
        backgroundColor: `${theme("colors.neutral.800")}20`,
      },
      ".border-glow-green": {
        borderColor: theme("colors.neutral.400"),
      },
    });

    // ─── Visual effects ─────────────────────────────────────
    addUtilities({
      ".ascii-scanline": {
        background:
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(232,232,232,0.02) 2px, rgba(232,232,232,0.02) 4px)",
      },
      ".ascii-noise": {
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27256%27 height=%27256%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.035%27/%3E%3C/svg%3E")',
      },
      ".au-contain": {
        contain: "layout style paint",
      },
      ".au-gpu": {
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
      },
    });
  },
  {
    theme: {
      extend: {
        colors: {
          au: {
            bg: "#050505",
            fg: "#e8e8e8",
            muted: "#8a8a8a",
            line: "#afafaf",
            accent: "#ffffff",
            surface: "#0a0a0a",
            "surface-elevated": "#101010",
          },
          terminal: {
            bg: "#050505",
            fg: "#e8e8e8",
            green: "#e8e8e8",
            "green-dim": "#8a8a8a",
            "green-dark": "#4a4a4a",
            amber: "#afafaf",
            cyan: "#e8e8e8",
            red: "#afafaf",
          },
        },
        fontFamily: {
          mono: [
            "IBM Plex Mono",
            "Fira Code",
            "JetBrains Mono",
            "Cascadia Code",
            "ui-monospace",
            "monospace",
          ],
        },
        animation: {
          "ascii-blink": "au-blink 1.1s step-end infinite",
          "ascii-typing": "au-typing 2s steps(30) forwards",
          "ascii-fade-in": "au-fade-in 0.25s ease-out forwards",
          "ascii-scan": "au-scan 6s linear infinite",
          "au-reveal": "au-reveal 0.35s ease-out forwards",
        },
        keyframes: {
          "au-blink": {
            "0%, 100%": { opacity: "1" },
            "50%": { opacity: "0" },
          },
          "au-typing": {
            from: { width: "0" },
            to: { width: "100%" },
          },
          "au-fade-in": {
            from: { opacity: "0", transform: "translateY(6px)" },
            to: { opacity: "1", transform: "translateY(0)" },
          },
          "au-reveal": {
            from: { opacity: "0", transform: "translateY(12px)" },
            to: { opacity: "1", transform: "translateY(0)" },
          },
          "au-scan": {
            "0%": { transform: "translateY(-100%)" },
            "100%": { transform: "translateY(100vh)" },
          },
        },
      },
    },
  }
);

export default asciiPlugin;
