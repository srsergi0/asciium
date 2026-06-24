'use strict';

var React11 = require('react');
var jsxRuntime = require('react/jsx-runtime');
var reactDom = require('react-dom');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

var React11__default = /*#__PURE__*/_interopDefault(React11);

// src/components/ascii-core.tsx

// src/utils/border-image.ts
var EDGES = `<line x1="13" y1="6" x2="23" y2="6" stroke-dasharray="7 3"/><line x1="13" y1="30" x2="23" y2="30" stroke-dasharray="7 3"/><line x1="6" y1="13" x2="6" y2="23" stroke-dasharray="7 3"/><line x1="30" y1="13" x2="30" y2="23" stroke-dasharray="7 3"/>`;
var CORNERS_RECORD = {
  frame: `<line x1="2.5" y1="6" x2="9.5" y2="6"/><line x1="6" y1="2.5" x2="6" y2="9.5"/><line x1="26.5" y1="6" x2="33.5" y2="6"/><line x1="30" y1="2.5" x2="30" y2="9.5"/><line x1="2.5" y1="30" x2="9.5" y2="30"/><line x1="6" y1="26.5" x2="6" y2="33.5"/><line x1="26.5" y1="30" x2="33.5" y2="30"/><line x1="30" y1="26.5" x2="30" y2="33.5"/>`,
  "frame-l": `<line x1="6" y1="6" x2="12" y2="6"/><line x1="6" y1="6" x2="6" y2="12"/><line x1="30" y1="6" x2="24" y2="6"/><line x1="30" y1="6" x2="30" y2="12"/><line x1="6" y1="30" x2="12" y2="30"/><line x1="6" y1="30" x2="6" y2="24"/><line x1="30" y1="30" x2="24" y2="30"/><line x1="30" y1="30" x2="30" y2="24"/>`
};
function makeSVG(corners) {
  const lcap = corners.includes("2.5") ? ' stroke-linecap="round"' : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g fill="none" stroke="#afafaf" stroke-width="1.5"${lcap}>${corners}${EDGES}</g></svg>`;
}
var DATA = {
  frame: `data:image/svg+xml;base64,${btoa(makeSVG(CORNERS_RECORD.frame))}`,
  "frame-l": `data:image/svg+xml;base64,${btoa(makeSVG(CORNERS_RECORD["frame-l"]))}`
};
function getFrameBorderStyle(variant = "frame") {
  return {
    borderImageSource: `url("${DATA[variant]}")`,
    borderImageSlice: "12",
    borderImageWidth: "12px",
    borderImageRepeat: "round",
    borderWidth: "12px",
    borderStyle: "solid",
    borderColor: "transparent"
  };
}
var borderClass = {
  solid: { wrap: "au-border-solid", body: "au-border-solid-body" },
  double: { wrap: "au-border-double", body: "au-border-double-body" },
  dashed: { wrap: "au-border-dashed", body: "au-border-dashed-body" },
  dots: { wrap: "au-border-dots", body: "au-border-dots-body" }
};
var ASCIIBorder = React11.memo(function ASCIIBorder2({
  children,
  style = "frame-l",
  className = "",
  glow = false,
  padding = "1rem"
}) {
  if (style === "frame" || style === "frame-l") {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: `text-au-line/50 ${glow ? "hover:text-au-fg/80" : ""} ${className}`,
        style: { ...getFrameBorderStyle(style), padding },
        children
      }
    );
  }
  const cls = borderClass[style];
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `${cls.wrap} ${glow ? "au-border-glow-utility" : ""} ${className}`, children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: cls.body, style: { padding }, children }) });
});
var legacyBoxStyles = {
  terminal: "au-terminal",
  highlight: "au-surface-elevated au-border-glow-utility"
};
var ASCIIBox = React11.memo(function ASCIIBox2({
  children,
  title,
  className = "",
  variant = "frame-l",
  glow = false
}) {
  if (variant === "frame" || variant === "frame-l") {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: `text-au-line/50 ${glow ? "hover:text-au-fg/80" : ""} ${className}`,
        style: { ...getFrameBorderStyle(variant), padding: "12px" },
        children: [
          title && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "border-b border-dashed border-au-line/15 px-1 pb-2 mb-2 text-xs font-mono text-au-muted", children: title }),
          children
        ]
      }
    );
  }
  if (variant in legacyBoxStyles) {
    const cls2 = legacyBoxStyles[variant];
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `${cls2} ${className}`, children: [
      title && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "border-b border-dashed border-au-line/15 px-4 py-2 text-xs font-mono text-au-muted", children: title }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "p-4", children })
    ] });
  }
  const cls = borderClass[variant];
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `${cls.wrap} ${glow ? "au-border-glow-utility" : ""} ${className}`, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cls.body, children: [
    title && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "border-b border-au-line/15 px-4 py-2 text-xs font-mono text-au-muted", children: title }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "p-4", children })
  ] }) });
});
var ASCIIBorderSVG = ASCIIBorder;
var ASCIIBoxSVG = ASCIIBox;
var ASCIIDivider = React11.memo(function ASCIIDivider2({
  label,
  width = 60,
  char = "\u2500",
  className = "",
  variant = "line"
}) {
  if (variant === "section" && label) {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `au-section-divider ${className}`, children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "uppercase tracking-widest text-au-fg", children: label }),
      /* @__PURE__ */ jsxRuntime.jsx(
        "span",
        {
          className: "flex-1 text-au-line/30 overflow-hidden whitespace-nowrap",
          "aria-hidden": "true",
          children: char.repeat(Math.max(0, width - label.length - 4))
        }
      )
    ] });
  }
  if (variant === "comment" && label) {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `font-mono text-xs text-au-muted/60 ${className}`, children: [
      "// ",
      label,
      " ",
      char.repeat(Math.max(0, width - label.length - 4))
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `font-mono text-au-line/20 overflow-hidden whitespace-nowrap ${className}`,
      role: "separator",
      "aria-hidden": "true",
      children: char.repeat(Math.max(0, width))
    }
  );
});
var ASCIICursor = React11.memo(function ASCIICursor2({
  variant = "block",
  className = ""
}) {
  const cursor = { block: "\u2588", underscore: "_", pipe: "\u2502" }[variant];
  return /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: `au-cursor ${className}`,
      "aria-hidden": "true",
      children: cursor
    }
  );
});
var ASCIITag = React11.memo(function ASCIITag2({
  children,
  variant = "default",
  className = ""
}) {
  const v = {
    default: "border-dashed border border-au-line/35 text-au-fg/85",
    filled: "bg-au-line/10 border-dashed border border-au-line/50 text-au-fg",
    outline: "border-dashed border border-au-line/20 text-au-muted"
  }[variant];
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: `au-tag ${v} ${className}`, children });
});
var ASCIINumberLabel = React11.memo(function ASCIINumberLabel2({
  number,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: `au-number-label ${className}`, children: [
    "[",
    String(number).padStart(2, "0"),
    "]"
  ] });
});
var ASCIIComment = React11.memo(function ASCIIComment2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: `font-mono text-au-muted/50 ${className}`, children: [
    "// ",
    children
  ] });
});
var ASCIIProgress = React11.memo(function ASCIIProgress2({
  value,
  max = 100,
  length = 20,
  showLabel = true,
  label,
  filledChar = "\u2588",
  emptyChar = "\u2591",
  className = ""
}) {
  const percent = Math.round(value / max * 100);
  const filledCount = Math.round(percent / 100 * length);
  const emptyCount = length - filledCount;
  const bar = filledChar.repeat(filledCount) + emptyChar.repeat(emptyCount);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `font-mono text-sm flex items-center gap-3 ${className}`, children: [
    label && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted min-w-[140px]", children: label }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/70", children: bar }),
    showLabel && /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-muted text-xs", children: [
      percent,
      "%"
    ] })
  ] });
});
var ASCIIProgressGroup = React11.memo(function ASCIIProgressGroup2({
  items,
  length = 20,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `space-y-2 ${className}`, children: items.map((item) => {
    var _a;
    return /* @__PURE__ */ jsxRuntime.jsx(
      ASCIIProgress,
      {
        value: item.value,
        max: (_a = item.max) != null ? _a : 100,
        length,
        label: item.label
      },
      item.label
    );
  }) });
});
var ASCIIBarChart = React11.memo(function ASCIIBarChart2({
  items,
  maxBarWidth = 30,
  className = ""
}) {
  const maxVal = Math.max(...items.map((i) => {
    var _a;
    return (_a = i.max) != null ? _a : 100;
  }));
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `font-mono text-sm space-y-1 ${className}`, children: items.map((item) => {
    const pct = item.value / maxVal;
    const barLen = Math.round(pct * maxBarWidth);
    const bar = "\u2588".repeat(barLen) + "\u2591".repeat(maxBarWidth - barLen);
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted min-w-[120px] text-right", children: item.label }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/70", children: bar }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-muted/60 text-xs w-8", children: [
        item.value,
        "%"
      ] })
    ] }, item.label);
  }) });
});
var ASCIIStatBox = React11.memo(function ASCIIStatBox2({
  stats,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `au-box p-4 font-mono ${className}`,
      style: { contain: "layout style paint" },
      children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntime.jsxs(
        "div",
        {
          className: `flex justify-between text-sm ${i < stats.length - 1 ? "border-b border-au-line/10 py-2" : "pt-2"}`,
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted uppercase tracking-wider text-xs", children: stat.label }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg font-bold", children: stat.value })
          ]
        },
        stat.label
      ))
    }
  );
});
var ASCIINav = React11.memo(function ASCIINav2({
  items,
  brand,
  action,
  className = "",
  heightClass = "h-20"
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "nav",
    {
      className: `sticky top-0 z-50 flex items-center justify-between border-b border-dashed border-au-line/15 bg-au-bg/90 backdrop-blur-sm px-6 ${heightClass} ${className}`,
      style: { contain: "layout style paint" },
      children: [
        brand ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "font-mono text-au-fg", children: brand }) : /* @__PURE__ */ jsxRuntime.jsx("div", { className: "font-mono text-au-fg text-sm", children: /* @__PURE__ */ jsxRuntime.jsx("pre", { className: "leading-none text-[10px] text-au-line", children: "+----+\n| SL |\n+----+" }) }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "hidden md:flex items-center gap-8", children: items.map((item) => /* @__PURE__ */ jsxRuntime.jsxs(
          "a",
          {
            href: item.href,
            className: "group font-mono text-xs tracking-wider text-au-muted transition-colors hover:text-au-fg",
            children: [
              item.number !== void 0 && /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-line/40 mr-1 group-hover:text-au-line/70 transition-colors", children: [
                "[",
                String(item.number).padStart(2, "0"),
                "]"
              ] }),
              item.label.toUpperCase()
            ]
          },
          item.href
        )) }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "font-mono text-au-fg text-sm flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted", children: ">" }),
          action != null ? action : /* @__PURE__ */ jsxRuntime.jsx(ASCIICursor, { variant: "underscore" })
        ] })
      ]
    }
  );
});
var ASCIIHero = React11.memo(function ASCIIHero2({
  title,
  subtitle,
  prompt,
  description,
  cta,
  children,
  className = "",
  lineNumbers = false,
  lineCount = 25
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `relative min-h-[80vh] flex items-center ${className}`, children: [
    lineNumbers && /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: "absolute left-0 top-0 h-full font-mono text-xs text-au-line/15 pr-4 select-none hidden sm:block",
        "aria-hidden": "true",
        children: Array.from({ length: lineCount }, (_, i) => /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-right leading-6", children: String(i + 1).padStart(2, "0") }, i))
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: lineNumbers ? "pl-8 sm:pl-12 w-full" : "w-full", children: [
      prompt && /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "font-mono text-sm text-au-muted mb-6", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40", children: "> " }),
        prompt
      ] }),
      title && /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "font-mono text-5xl md:text-7xl lg:text-8xl font-bold text-au-fg tracking-tight mb-4 leading-none", children: title }),
      subtitle && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-mono text-au-fg/70 text-sm md:text-base tracking-[0.4em] uppercase mb-6", children: subtitle }),
      description && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-mono text-au-muted text-sm md:text-base max-w-md leading-relaxed mb-8", children: description }),
      cta && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "mt-6", children: cta }),
      children
    ] })
  ] });
});
var ASCIIPrompt = React11.memo(function ASCIIPrompt2({
  command,
  children,
  showCursor = true,
  variant = "input",
  className = ""
}) {
  if (variant === "multi") {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `font-mono text-sm space-y-1 ${className}`, children: [
      command && /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40", children: "> " }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: command }),
        showCursor && /* @__PURE__ */ jsxRuntime.jsx(ASCIICursor, { variant: "block", className: "text-au-fg" })
      ] }),
      children && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-au-muted pl-4", children })
    ] });
  }
  if (variant === "output") {
    return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `font-mono text-sm text-au-muted ${className}`, children });
  }
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `font-mono text-sm ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40", children: "> " }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: command }),
    showCursor && /* @__PURE__ */ jsxRuntime.jsx(ASCIICursor, { variant: "block", className: "text-au-fg" })
  ] });
});
var ASCIIFooter = React11.memo(function ASCIIFooter2({
  brand = "ASCII UI",
  year = (/* @__PURE__ */ new Date()).getFullYear(),
  right,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "footer",
    {
      className: `border-t border-dashed border-au-line/15 px-6 py-4 font-mono text-xs text-au-muted/60 flex items-center justify-between ${className}`,
      style: { contain: "layout style paint" },
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
          "\xA9 ",
          year,
          " ",
          brand
        ] }),
        right && /* @__PURE__ */ jsxRuntime.jsx("div", { children: right })
      ]
    }
  );
});
function clampWidth(w) {
  return Math.max(12, Math.min(80, w));
}
var ASCIICard = React11.memo(function ASCIICard2({
  children,
  width,
  variant = "default",
  href,
  className = ""
}) {
  const Wrapper = href ? "a" : "div";
  const wrapperProps = href ? { href } : {};
  if (variant === "default") {
    return /* @__PURE__ */ jsxRuntime.jsx(
      Wrapper,
      {
        ...wrapperProps,
        className: `group block au-box p-5 font-mono transition-all duration-200 hover:border-au-line/45 ${className}`,
        style: {
          contain: "layout style paint",
          ...width ? { minWidth: `${clampWidth(width)}ch` } : {}
        },
        children
      }
    );
  }
  const borderStyle = getFrameBorderStyle(variant);
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Wrapper,
    {
      ...wrapperProps,
      className: `group relative font-mono transition-colors ${className}`,
      style: {
        ...width ? { minWidth: `${clampWidth(width)}ch` } : {}
      },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none transition-opacity duration-150 group-hover:opacity-100",
            style: { ...borderStyle, opacity: 0.5 },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative flex flex-col gap-2", style: { padding: "16px" }, children })
      ]
    }
  );
});
var ASCIICardNumber = React11.memo(function ASCIICardNumber2({
  children,
  className = ""
}) {
  const formatted = typeof children === "number" || typeof children === "string" && !isNaN(Number(children)) ? `[${String(children).padStart(2, "0")}]` : children;
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `au-number-label mb-3 ${className}`, children: formatted });
});
var ASCIICardTitle = React11.memo(function ASCIICardTitle2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("h3", { className: `text-lg md:text-xl text-au-fg font-bold mb-1 group-hover:au-glow transition-all ${className}`, children });
});
var ASCIICardSubtitle = React11.memo(function ASCIICardSubtitle2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `text-xs text-au-muted mb-4 font-mono ${className}`, children });
});
var ASCIICardDescription = React11.memo(function ASCIICardDescription2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("p", { className: `text-sm text-au-muted mt-4 leading-relaxed ${className}`, children });
});
var ASCIICardTags = React11.memo(function ASCIICardTags2({
  tags,
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `flex flex-wrap gap-2 mt-5 ${className}`, children: tags ? tags.map((tag) => /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: "border border-dashed border-au-line/25 px-2 py-0.5 text-[11px] text-au-muted transition-colors group-hover:border-au-line/50 group-hover:text-au-fg",
      children: tag
    },
    tag
  )) : children });
});
var ASCIICardIcon = React11.memo(function ASCIICardIcon2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("pre", { className: `text-au-line/50 text-[9px] sm:text-[10px] leading-tight whitespace-pre my-1 self-start ${className}`, children });
});
var ASCIICardGrid = React11.memo(function ASCIICardGrid2({
  children,
  columns = 3,
  className = ""
}) {
  const gridClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
  }[columns];
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `grid ${gridClass} gap-4 ${className}`, children });
});
var DEFAULT_ICONS = {
  python: `\u256D\u2500\u2500\u256E
\u2502Py\u2502
\u2570\u2500\u2500\u256F`,
  fastapi: ` \u26A1 
\u2571\u2500\u2500\u2572
\u2572__\u2571`,
  openai: ` \u256D\u256E 
\u256D\u2500\u2500\u256E
\u2502\u25C9 \u2502
\u2570\u2500\u2500\u256F`,
  langchain: `\u250C\u221E\u2500\u2510
\u2502\u29D6 \u2502
\u2514\u2500\u2500\u2518`,
  docker: ` \u2583\u2583 
\u2583\u2583\u2583\u2583
\u2580\u2580\u2580\u2580`,
  postgresql: `\u250C\u2500\u2500\u2510
\u2502\u{1F418}\u2502
\u2514\u2500\u2500\u2518`,
  aws: `  \u2571\u2572 
 \u2571\u2601\u2572
\u2571____\u2572`,
  vercel: `  \u25B2  
 \u2571 \u2572 
\u2571___\u2572`,
  qdrant: ` \u250C\u2510 
 \u2502\u2502 
 \u2514\u2518 `,
  redis: ` \u256D\u2500\u256E
 \u2502\u25CF\u2502
 \u2570\u2500\u256F`,
  pytorch: ` \u{1F525} 
\u2571\u2500\u2500\u2572
\u2572__\u2571`,
  typescript: `\u250C\u2500\u2500\u2510
\u2502TS\u2502
\u2514\u2500\u2500\u2518`,
  react: ` \u25CE 
~\u25CE~
 \u25CE `,
  nodejs: ` \u2554\u2550\u2557
 \u2551\u2592\u2551
 \u255A\u2550\u255D`,
  tailwind: ` \uFF5E 
\u224B\u224B\u224B
 \uFF5E `,
  default: `\u250C\u2500\u2500\u2510
\u2502\u2591\u2591\u2502
\u2514\u2500\u2500\u2518`
};
var ASCIITechIcon = React11.memo(function ASCIITechIcon2({
  name,
  icon,
  className = ""
}) {
  const art = icon || DEFAULT_ICONS[name.toLowerCase()] || DEFAULT_ICONS.default;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `text-center group ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx("pre", { className: "text-au-line/50 text-sm leading-tight inline-block text-left transition-colors group-hover:text-au-fg group-hover:au-glow", children: art }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-xs text-au-muted mt-2 font-mono transition-colors group-hover:text-au-fg", children: name })
  ] });
});
var ASCIITechStack = React11.memo(function ASCIITechStack2({
  children,
  className = "",
  columns = 7
}) {
  const grid = {
    4: "grid-cols-2 sm:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
    6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-6",
    7: "grid-cols-2 sm:grid-cols-4 md:grid-cols-7",
    8: "grid-cols-2 sm:grid-cols-4 md:grid-cols-8",
    10: "grid-cols-2 sm:grid-cols-5 md:grid-cols-10"
  }[columns];
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `grid ${grid} gap-6 ${className}`, children });
});
var ASCIIContact = React11.memo(function ASCIIContact2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `font-mono text-sm space-y-2 ${className}`, children });
});
var ASCIIContactItem = React11.memo(function ASCIIContactItem2({
  label,
  href,
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `flex items-center gap-3 ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted uppercase text-xs min-w-[80px]", children: label }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/30", children: "\u2192" }),
    href ? /* @__PURE__ */ jsxRuntime.jsx(
      "a",
      {
        href,
        className: "text-au-fg/80 hover:text-au-fg transition-colors underline-offset-4 hover:underline",
        children
      }
    ) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg/80", children })
  ] });
});
var ASCIIAbout = React11.memo(function ASCIIAbout2({
  lines,
  stats,
  skills,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `grid grid-cols-1 md:grid-cols-3 gap-8 ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "space-y-3 font-mono text-sm text-au-muted", children: lines.map((line, i) => /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/30 mr-2", children: "+" }),
      line
    ] }, i)) }),
    stats && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "au-box p-4 font-mono", children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: `flex justify-between text-sm gap-8 ${i < stats.length - 1 ? "border-b border-dashed border-au-line/10 py-2" : "pt-2"}`,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted uppercase text-xs tracking-wider", children: stat.label }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg font-bold", children: stat.value })
        ]
      },
      stat.label
    )) }),
    skills && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "font-mono text-sm space-y-2", style: { contain: "layout style paint" }, children: skills.map((skill) => {
      const filled = Math.round(skill.value / 100 * 14);
      const bar = "\u2588".repeat(filled) + "\u2591".repeat(14 - filled);
      return /* @__PURE__ */ jsxRuntime.jsxs(
        "div",
        {
          className: "flex items-baseline",
          style: { gap: "1ch" },
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted truncate", style: { width: "22ch" }, children: skill.label }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40 tracking-tight", style: { width: "16ch" }, children: bar }),
            /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-fg text-xs text-right", style: { width: "4ch" }, children: [
              skill.value,
              "%"
            ] })
          ]
        },
        skill.label
      );
    }) })
  ] });
});
var ASCII_FONT = {
  A: ["  \u2588\u2588\u2588\u2588  ", " \u2588\u2588  \u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "        "],
  B: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  C: [" \u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", " \u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  D: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  E: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588  ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  F: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588  ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "        "],
  G: [" \u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588  \u2588\u2588\u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  H: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "        "],
  I: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  J: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "     \u2588\u2588 ", "     \u2588\u2588 ", "     \u2588\u2588 ", "\u2588\u2588   \u2588\u2588 ", "\u2588\u2588   \u2588\u2588 ", " \u2588\u2588\u2588\u2588\u2588  ", "        "],
  K: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588   \u2588\u2588 ", "\u2588\u2588  \u2588\u2588  ", "\u2588\u2588\u2588\u2588\u2588   ", "\u2588\u2588  \u2588\u2588  ", "\u2588\u2588   \u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "        "],
  L: ["\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  M: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588  \u2588\u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588 \u2588\u2588 \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "        "],
  N: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588   \u2588\u2588", "\u2588\u2588\u2588\u2588  \u2588\u2588", "\u2588\u2588 \u2588\u2588 \u2588\u2588", "\u2588\u2588  \u2588\u2588\u2588\u2588", "\u2588\u2588   \u2588\u2588\u2588", "\u2588\u2588    \u2588\u2588", "        "],
  O: [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  P: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588      ", "\u2588\u2588      ", "\u2588\u2588      ", "        "],
  Q: [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588 \u2588\u2588 \u2588\u2588", "\u2588\u2588   \u2588\u2588 ", " \u2588\u2588\u2588\u2588\u2588 \u2588", "        "],
  R: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588  \u2588\u2588  ", "\u2588\u2588   \u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "        "],
  S: [" \u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588      ", "\u2588\u2588      ", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "      \u2588\u2588", "      \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  T: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "        "],
  U: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  V: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588  \u2588\u2588 ", "  \u2588\u2588\u2588\u2588  ", "   \u2588\u2588   ", "        "],
  W: ["\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588 \u2588\u2588 \u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588\u2588  \u2588\u2588\u2588", "\u2588\u2588    \u2588\u2588", "        "],
  X: ["\u2588\u2588    \u2588\u2588", " \u2588\u2588  \u2588\u2588 ", "  \u2588\u2588\u2588\u2588  ", "   \u2588\u2588   ", "  \u2588\u2588\u2588\u2588  ", " \u2588\u2588  \u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "        "],
  Y: ["\u2588\u2588    \u2588\u2588", " \u2588\u2588  \u2588\u2588 ", "  \u2588\u2588\u2588\u2588  ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "        "],
  Z: ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "     \u2588\u2588 ", "    \u2588\u2588  ", "   \u2588\u2588   ", "  \u2588\u2588    ", " \u2588\u2588     ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  " ": ["        ", "        ", "        ", "        ", "        ", "        ", "        ", "        "],
  "0": [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588  \u2588\u2588\u2588\u2588", "\u2588\u2588 \u2588\u2588\u2588\u2588\u2588", "\u2588\u2588\u2588\u2588 \u2588\u2588 ", "\u2588\u2588\u2588\u2588  \u2588\u2588", "\u2588\u2588\u2588   \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  "1": ["   \u2588\u2588   ", "  \u2588\u2588\u2588   ", " \u2588\u2588\u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", "   \u2588\u2588   ", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  "2": [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "     \u2588\u2588 ", "    \u2588\u2588  ", "  \u2588\u2588    ", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "        "],
  "3": [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "     \u2588\u2588 ", "  \u2588\u2588\u2588\u2588  ", "     \u2588\u2588 ", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  "4": ["\u2588\u2588   \u2588\u2588 ", "\u2588\u2588   \u2588\u2588 ", "\u2588\u2588   \u2588\u2588 ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "     \u2588\u2588 ", "     \u2588\u2588 ", "     \u2588\u2588 ", "        "],
  "5": ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "     \u2588\u2588 ", "     \u2588\u2588 ", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  "6": [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588      ", "\u2588\u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  "7": ["\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588", "     \u2588\u2588 ", "    \u2588\u2588  ", "   \u2588\u2588   ", "  \u2588\u2588    ", " \u2588\u2588     ", "\u2588\u2588      ", "        "],
  "8": [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588 ", "        "],
  "9": [" \u2588\u2588\u2588\u2588\u2588\u2588 ", "\u2588\u2588    \u2588\u2588", "\u2588\u2588    \u2588\u2588", " \u2588\u2588\u2588\u2588\u2588\u2588\u2588", "     \u2588\u2588 ", "    \u2588\u2588  ", " \u2588\u2588\u2588\u2588   ", "        "]
};
var ASCIIArtText = React11.memo(function ASCIIArtText2({
  text,
  className = "",
  glow = false
}) {
  const rows = React11.useMemo(() => {
    const chars = text.toUpperCase().split("");
    const out = Array(8).fill("");
    chars.forEach((char) => {
      const glyph = ASCII_FONT[char] || ASCII_FONT[" "];
      glyph.forEach((line, i) => {
        out[i] += line + " ";
      });
    });
    return out;
  }, [text]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "pre",
    {
      className: `font-mono text-au-line leading-[0.95] select-none whitespace-pre ${glow ? "au-glow" : ""} ${className}`,
      "aria-label": text,
      children: rows.join("\n")
    }
  );
});
var ASCIIDotArt = React11.memo(function ASCIIDotArt2({
  seed = "ascii",
  width = 40,
  height = 20,
  chars = ".:\xB7\u2219*#@%&",
  className = ""
}) {
  const lines = React11.useMemo(() => {
    const out = [];
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }
    for (let y = 0; y < height; y++) {
      let line = "";
      for (let x = 0; x < width; x++) {
        hash = hash * 16807 + x * 31 + y * 17 & 2147483647;
        const idx = hash % chars.length;
        const opacity = hash % 100 / 100;
        line += opacity > 0.25 ? chars[idx] : " ";
      }
      out.push(line);
    }
    return out;
  }, [seed, width, height, chars]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "pre",
    {
      className: `font-mono text-xs text-au-line/30 leading-tight select-none ${className}`,
      "aria-hidden": "true",
      children: lines.join("\n")
    }
  );
});
var ASCIIPortrait = React11.memo(function ASCIIPortrait2({
  seed = "sergio-lazaro",
  width = 80,
  height = 80,
  chars = ".:\xB7\u2219*#@%&",
  className = ""
}) {
  const art = React11.useMemo(() => {
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(cx, cy) * 0.92;
    const out = [];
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
        const t = dist / radius;
        hash = hash * 16807 + x * 13 + y * 7 & 2147483647;
        const n = hash / 2147483647;
        const density = (1 - t) * 0.85 + 0.1;
        const value = n * density;
        const idx = Math.floor(value * chars.length);
        line += chars[Math.min(idx, chars.length - 1)];
      }
      out.push(line);
    }
    return out;
  }, [seed, width, height, chars]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "pre",
    {
      className: `font-mono text-[5px] sm:text-[6px] md:text-[7px] leading-[0.75] text-au-line/45 select-none whitespace-pre ${className}`,
      "aria-hidden": "true",
      children: art.join("\n")
    }
  );
});
var ASCIIOrbitalRings = React11.memo(function ASCIIOrbitalRings2({
  count = 3,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `pointer-events-none absolute inset-0 flex items-center justify-center ${className}`,
      "aria-hidden": "true",
      children: Array.from({ length: count }, (_, i) => {
        const size = 70 + i * 30;
        const duration = 12 + i * 5;
        const delay = i * -3;
        return /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: "absolute rounded-full border border-dashed border-au-line/20",
            style: {
              width: `${size}%`,
              height: `${size}%`,
              animation: `spin ${duration}s linear infinite`,
              animationDelay: `${delay}s`,
              transform: `rotateX(${60 + i * 5}deg) rotateY(${15 + i * 8}deg)`
            }
          },
          i
        );
      })
    }
  );
});
var ASCIIFloatingPanels = React11.memo(function ASCIIFloatingPanels2({
  panels,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `absolute inset-0 pointer-events-none ${className}`, children: panels.map((panel, i) => /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: "absolute font-mono text-[10px] leading-tight border border-au-line/20 bg-au-surface/80 p-2 backdrop-blur-sm",
      style: {
        top: i === 0 ? "8%" : i === 1 ? "22%" : "72%",
        right: i === 0 ? "4%" : i === 1 ? "12%" : "6%",
        contain: "layout style paint"
      },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-au-muted/70 uppercase tracking-wider", children: panel.label }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-au-fg mt-0.5", children: panel.value })
      ]
    },
    i
  )) });
});
var ASCIILine = React11.memo(function ASCIILine2({
  width = 60,
  style = "solid",
  className = ""
}) {
  const char = React11.useMemo(() => {
    const patterns = {
      solid: "\u2500",
      double: "\u2550",
      dots: "\xB7 \xB7 \xB7 ",
      arrows: "\u2500\u2500\u25BA\u2500\u2500\u25BA\u2500\u2500\u25BA",
      mixed: "\u2500\xB7\u2500\xB7\u2500\xB7\u2500\xB7\u2500"
    };
    return patterns[style];
  }, [style]);
  const repeat = style === "dots" || style === "arrows" || style === "mixed" ? Math.ceil(width / char.length) : width;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `font-mono text-au-line/20 overflow-hidden whitespace-nowrap ${className}`,
      "aria-hidden": "true",
      children: char.repeat(repeat).slice(0, width)
    }
  );
});
var ASCIICorner = React11.memo(function ASCIICorner2({
  position = "top-left",
  size = 5,
  className = ""
}) {
  const corners = React11.useMemo(() => ({
    "top-left": "\u250C" + "\u2500".repeat(size - 1) + "\n\u2502",
    "top-right": "\u2500".repeat(size - 1) + "\u2510\n" + " ".repeat(size - 1) + "\u2502",
    "bottom-left": "\u2502\n\u2514" + "\u2500".repeat(size - 1),
    "bottom-right": " ".repeat(size - 1) + "\u2502\n" + "\u2500".repeat(size - 1) + "\u2518"
  }), [size]);
  return /* @__PURE__ */ jsxRuntime.jsx("pre", { className: `font-mono text-xs text-au-line/30 ${className}`, children: corners[position] });
});
var ASCIILogoBox = React11.memo(function ASCIILogoBox2({
  text,
  width,
  className = ""
}) {
  const art = React11.useMemo(() => {
    const inner = width ? Math.max(text.length, width - 2) : text.length;
    const padLeft = Math.floor((inner - text.length) / 2);
    const padRight = inner - text.length - padLeft;
    const line = "|" + " ".repeat(padLeft) + text + " ".repeat(padRight) + "|";
    const border = "+" + "-".repeat(inner) + "+";
    return [border, line, border].join("\n");
  }, [text, width]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "pre",
    {
      className: `font-mono text-au-line/70 leading-none select-none whitespace-pre ${className}`,
      "aria-label": text,
      children: art
    }
  );
});
var ASCIILogoCard = React11.memo(function ASCIILogoCard2({
  name,
  text,
  href,
  className = ""
}) {
  const display = text != null ? text : name.slice(0, 2).toUpperCase();
  const Wrapper = href ? "a" : "div";
  const wrapperProps = href ? { href } : {};
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Wrapper,
    {
      ...wrapperProps,
      className: `group flex flex-col items-center justify-center gap-3 au-box p-5 transition-all duration-200 hover:border-au-line/45 hover:au-border-glow-utility ${className}`,
      style: { contain: "layout style paint" },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          ASCIILogoBox,
          {
            text: display,
            className: "text-xs sm:text-sm transition-colors group-hover:text-au-fg group-hover:au-glow"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-mono text-xs text-au-muted transition-colors group-hover:text-au-fg", children: name })
      ]
    }
  );
});
var ASCIILogoGrid = React11.memo(function ASCIILogoGrid2({
  items,
  columns = 4,
  className = ""
}) {
  const gridClass = React11.useMemo(() => {
    const map = {
      2: "grid-cols-2",
      3: "grid-cols-2 sm:grid-cols-3",
      4: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4",
      5: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
      6: "grid-cols-2 sm:grid-cols-3 md:grid-cols-6",
      7: "grid-cols-2 sm:grid-cols-4 md:grid-cols-7",
      8: "grid-cols-2 sm:grid-cols-4 md:grid-cols-8"
    };
    return map[columns];
  }, [columns]);
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `grid ${gridClass} gap-4 ${className}`, children: items.map((item) => /* @__PURE__ */ jsxRuntime.jsx(ASCIILogoCard, { ...item }, item.name)) });
});
var ASCIIResearchLogs = React11.memo(function ASCIIResearchLogs2({
  logs,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `font-mono text-sm space-y-3 ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-au-muted uppercase tracking-widest text-xs mb-3", children: "// Research Logs" }),
    logs.map((log, i) => /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        className: "flex gap-4 border-l border-dashed border-au-line/20 pl-3 py-1 hover:border-au-line/50 transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-line/40 whitespace-nowrap", children: [
            "[",
            log.date,
            "]"
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted", children: log.title })
        ]
      },
      i
    ))
  ] });
});
var ASCIICaseStudy = React11.memo(function ASCIICaseStudy2({
  title,
  steps,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `au-box p-5 font-mono ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-au-number-label mb-4 uppercase tracking-widest text-xs", children: [
      "// Case Study: ",
      title
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "space-y-4", children: steps.map((step, i) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-[80px_1fr] gap-4", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-line/40 text-xs uppercase pt-0.5", children: [
        String(i + 1).padStart(2, "0"),
        ". ",
        step.phase
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-au-muted text-sm leading-relaxed", children: step.content })
    ] }, i)) })
  ] });
});
var ASCIILiveMetrics = React11.memo(function ASCIILiveMetrics2({
  metrics,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `grid grid-cols-1 sm:grid-cols-3 gap-4 ${className}`, children: metrics.map((metric, i) => /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: "au-box p-4 text-center hover:border-au-line/40 transition-colors",
      style: { contain: "layout style paint" },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-2xl md:text-3xl font-mono font-bold text-au-fg mb-1", children: metric.value }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-[10px] uppercase tracking-widest text-au-muted", children: metric.label })
      ]
    },
    i
  )) });
});
var ASCIIContactTerminal = React11.memo(function ASCIIContactTerminal2({
  headline,
  subheadline,
  className = ""
}) {
  const [text, setText] = React11.useState("");
  const target = React11.useMemo(() => `${headline}${subheadline ? ` ${subheadline}` : ""}`, [headline, subheadline]);
  const idxRef = React11.useRef(0);
  const rafRef = React11.useRef(null);
  const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  React11.useEffect(() => {
    if (reducedMotion) {
      setText(target);
      return;
    }
    setText("");
    idxRef.current = 0;
    const type = () => {
      idxRef.current += 1;
      setText(target.slice(0, idxRef.current));
      if (idxRef.current < target.length) {
        rafRef.current = window.setTimeout(type, 40);
      }
    };
    rafRef.current = window.setTimeout(type, 400);
    return () => {
      if (rafRef.current) window.clearTimeout(rafRef.current);
    };
  }, [target, reducedMotion]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `au-terminal p-5 md:p-6 font-mono min-h-[160px] ${className}`,
      style: { contain: "layout style paint" },
      children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-start gap-2 text-sm md:text-base leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40", children: ">" }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: text }),
        /* @__PURE__ */ jsxRuntime.jsx(ASCIICursor, { variant: "block", className: "text-au-fg" })
      ] })
    }
  );
});
var ASCIIRevealSection = React11.memo(function ASCIIRevealSection2({
  children,
  className = "",
  as: Tag = "section"
}) {
  const Component = Tag;
  return /* @__PURE__ */ jsxRuntime.jsx(Component, { className, children });
});
var ASCIIFrame = React11.memo(function ASCIIFrame2({
  children,
  className = "",
  as: Tag = "div",
  href,
  padding = "12px",
  minWidth,
  variant = "frame",
  dim = 0.5
}) {
  const style = React11.useMemo(() => getFrameBorderStyle(variant), [variant]);
  const Wrapper = href ? "a" : Tag;
  const extraProps = href ? { href } : {};
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Wrapper,
    {
      ...extraProps,
      className: `group relative font-mono ${className}`,
      style: { minWidth },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: "absolute inset-0 pointer-events-none transition-opacity duration-150 group-hover:opacity-100",
            style: { ...style, opacity: dim, padding: 0 },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "relative", style: { padding }, children })
      ]
    }
  );
});
function drawLineOnGrid(x0, y0, x1, y1, grid, pointChar, lineCharDefault) {
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let x = x0;
  let y = y0;
  const deltaX = x1 - x0;
  const deltaY = y1 - y0;
  let lineSymbol = lineCharDefault;
  if (deltaX !== 0) {
    const slope = -deltaY / deltaX;
    if (Math.abs(slope) < 0.25) {
      lineSymbol = "\u2500";
    } else if (slope >= 0.25 && slope < 1.8) {
      lineSymbol = "\u2571";
    } else if (slope <= -0.25 && slope > -1.8) {
      lineSymbol = "\u2572";
    } else {
      lineSymbol = "\u2502";
    }
  } else {
    lineSymbol = "\u2502";
  }
  while (true) {
    if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) {
      if (grid[y][x] !== pointChar) {
        grid[y][x] = lineSymbol;
      }
    }
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      x += sx;
    }
    if (e2 < dx) {
      err += dx;
      y += sy;
    }
  }
}
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
var PIE_SHADES = ["\u2588", "\u2593", "\u2592", "\u2591", "\u25A0", "\u259E", "\u259A", "\u253C"];
var ASCIIPieChart = React11.memo(function ASCIIPieChart2({
  data,
  size = 17,
  donut = false,
  className = ""
}) {
  const totalVal = React11.useMemo(() => data.reduce((s, d) => s + d.value, 0) || 1, [data]);
  const art = React11.useMemo(() => {
    const s = size % 2 === 0 ? size + 1 : size;
    const grid = Array.from({ length: s }, () => Array(s).fill(" "));
    const cx = (s - 1) / 2;
    const cy = cx;
    const R = (s - 1) / 2;
    const innerR = donut ? R * 0.4 : 0;
    let cum = 0;
    const segments = [];
    data.forEach((d, i) => {
      const pct = d.value / totalVal;
      segments.push({
        start: cum,
        end: cum + pct * Math.PI * 2,
        idx: i
      });
      cum += pct * Math.PI * 2;
    });
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.sqrt(dx * dx * 1.6 + dy * dy);
        if (Math.abs(dist - R) < 0.45) {
          grid[y][x] = "o";
          continue;
        }
        if (donut && Math.abs(dist - innerR) < 0.45) {
          grid[y][x] = "\xB7";
          continue;
        }
        if (dist > R || dist < innerR) continue;
        const angle = (Math.atan2(dy, dx * 1.2) + Math.PI * 2.5) % (Math.PI * 2);
        for (const seg of segments) {
          if (angle >= seg.start && angle <= seg.end) {
            const shadeIdx = seg.idx % PIE_SHADES.length;
            grid[y][x] = PIE_SHADES[shadeIdx];
            break;
          }
        }
      }
    }
    return grid.map((r) => r.join("")).join("\n");
  }, [data, size, donut, totalVal]);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `font-mono text-[9px] sm:text-[11px] leading-[0.8] whitespace-pre select-none ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx("pre", { className: "text-au-fg/90 mb-3", children: art }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] sm:text-xs", children: data.map((d, i) => /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-1.5 text-au-muted", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: PIE_SHADES[i % PIE_SHADES.length] }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-bold text-au-fg/80", children: d.label }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-accent", children: [
        "(",
        Math.round(d.value / totalVal * 100),
        "%)"
      ] })
    ] }, d.label)) })
  ] });
});
var BAR_SHADES = ["\u2588", "\u2593", "\u2592", "\u2591"];
var ASCIIBarChartV = React11.memo(function ASCIIBarChartV2({
  data,
  width = 40,
  height = 14,
  className = "",
  showGrid = true
}) {
  const art = React11.useMemo(() => {
    if (data.length === 0) return "[no data]";
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const plotW = width - 8;
    const plotH = height - 3;
    const cols = data.length;
    const colSpace = Math.floor(plotW / cols);
    const barW = Math.max(1, colSpace - 1);
    const grid = Array.from({ length: plotH }, () => Array(plotW).fill(" "));
    if (showGrid) {
      for (let y = 0; y < plotH; y++) {
        for (let x = 0; x < plotW; x++) {
          if (y % 3 === 0 && x % 4 === 0) {
            grid[y][x] = "\xB7";
          }
        }
      }
    }
    data.forEach((d, i) => {
      const barH = Math.round(d.value / maxVal * plotH);
      const xStart = i * colSpace + Math.floor((colSpace - barW) / 2);
      for (let by = 0; by < barH && by < plotH; by++) {
        const y = plotH - 1 - by;
        const shadeIndex = clamp(Math.floor(by / plotH * BAR_SHADES.length), 0, BAR_SHADES.length - 1);
        const shadeChar = BAR_SHADES[shadeIndex];
        for (let bx = 0; bx < barW; bx++) {
          const x = xStart + bx;
          if (x >= 0 && x < plotW) {
            grid[y][x] = shadeChar;
          }
        }
      }
    });
    const rows = [];
    rows.push("     \u250C" + "\u2500".repeat(plotW) + "\u2510");
    for (let y = 0; y < plotH; y++) {
      let label = "";
      if (y === 0) label = String(maxVal).padStart(4);
      else if (y === Math.floor(plotH / 2)) label = String(Math.round(maxVal / 2)).padStart(4);
      else if (y === plotH - 1) label = "0".padStart(4);
      else label = "    ";
      rows.push(`${label} \u2502${grid[y].join("")}\u2502`);
    }
    rows.push("     \u2514" + "\u2500".repeat(plotW) + "\u2518");
    let labelLine = "      ";
    data.forEach((d, i) => {
      const xStart = i * colSpace + Math.floor((colSpace - barW) / 2);
      const spaceBefore = xStart - (labelLine.length - 6);
      if (spaceBefore > 0) {
        labelLine += " ".repeat(spaceBefore);
      }
      labelLine += d.label.slice(0, barW).padEnd(barW);
    });
    rows.push(labelLine);
    return rows.join("\n");
  }, [data, width, height, showGrid]);
  return /* @__PURE__ */ jsxRuntime.jsx("pre", { className: `font-mono text-[10px] sm:text-xs leading-[1.1] select-none text-au-fg/90 whitespace-pre ${className}`, children: art });
});
var ASCIILineChart = React11.memo(function ASCIILineChart2({
  data,
  width = 44,
  height = 14,
  className = "",
  pointChar = "\u25CF",
  showGrid = true
}) {
  const art = React11.useMemo(() => {
    if (data.length < 2) return "[need \u22652 data points]";
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const plotW = width - 8;
    const plotH = height - 3;
    const pts = data.length;
    const grid = Array.from({ length: plotH }, () => Array(plotW).fill(" "));
    if (showGrid) {
      for (let y = 0; y < plotH; y++) {
        for (let x = 0; x < plotW; x++) {
          if (y % 2 === 0 && x % 4 === 0) {
            grid[y][x] = "\xB7";
          }
        }
      }
    }
    const xCoords = [];
    const yCoords = [];
    data.forEach((d, i) => {
      const x = Math.round(i / (pts - 1) * (plotW - 1));
      const y = Math.round(plotH - 1 - d.value / maxVal * (plotH - 1));
      xCoords.push(clamp(x, 0, plotW - 1));
      yCoords.push(clamp(y, 0, plotH - 1));
    });
    for (let i = 0; i < pts - 1; i++) {
      drawLineOnGrid(xCoords[i], yCoords[i], xCoords[i + 1], yCoords[i + 1], grid, pointChar, "\u2508");
    }
    for (let i = 0; i < pts; i++) {
      const x = xCoords[i];
      const y = yCoords[i];
      if (x >= 0 && x < plotW && y >= 0 && y < plotH) {
        grid[y][x] = pointChar;
      }
    }
    const rows = [];
    rows.push("     \u250C" + "\u2500".repeat(plotW) + "\u2510");
    for (let y = 0; y < plotH; y++) {
      let label = "";
      if (y === 0) label = String(maxVal).padStart(4);
      else if (y === Math.floor(plotH / 2)) label = String(Math.round(maxVal / 2)).padStart(4);
      else if (y === plotH - 1) label = "0".padStart(4);
      else label = "    ";
      rows.push(`${label} \u2502${grid[y].join("")}\u2502`);
    }
    rows.push("     \u2514" + "\u2500".repeat(plotW) + "\u2518");
    let labelLine = "      ";
    data.forEach((d, i) => {
      const x = xCoords[i];
      const name = d.label.slice(0, 3);
      const spaceBefore = x - (labelLine.length - 6);
      if (spaceBefore > 0) {
        labelLine += " ".repeat(spaceBefore);
      }
      labelLine += name;
    });
    rows.push(labelLine);
    return rows.join("\n");
  }, [data, width, height, pointChar, showGrid]);
  return /* @__PURE__ */ jsxRuntime.jsx("pre", { className: `font-mono text-[10px] sm:text-xs leading-[1.1] select-none text-au-fg/90 whitespace-pre ${className}`, children: art });
});
var ASCIIAreaChart = React11.memo(function ASCIIAreaChart2({
  data,
  width = 44,
  height = 14,
  className = "",
  pointChar = "\u25CF",
  fillChar = "\u2592",
  showGrid = true
}) {
  const art = React11.useMemo(() => {
    if (data.length < 2) return "[need \u22652 data points]";
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const plotW = width - 8;
    const plotH = height - 3;
    const pts = data.length;
    const grid = Array.from({ length: plotH }, () => Array(plotW).fill(" "));
    if (showGrid) {
      for (let y = 0; y < plotH; y++) {
        for (let x = 0; x < plotW; x++) {
          if (y % 3 === 0 && x % 4 === 0) {
            grid[y][x] = "\xB7";
          }
        }
      }
    }
    const xCoords = [];
    const yCoords = [];
    data.forEach((d, i) => {
      const x = Math.round(i / (pts - 1) * (plotW - 1));
      const y = Math.round(plotH - 1 - d.value / maxVal * (plotH - 1));
      xCoords.push(clamp(x, 0, plotW - 1));
      yCoords.push(clamp(y, 0, plotH - 1));
    });
    const lineCeilings = Array(plotW).fill(plotH);
    for (let i = 0; i < pts - 1; i++) {
      const tempGrid = Array.from({ length: plotH }, () => Array(plotW).fill(" "));
      drawLineOnGrid(xCoords[i], yCoords[i], xCoords[i + 1], yCoords[i + 1], tempGrid, pointChar, fillChar);
      for (let col = xCoords[i]; col <= xCoords[i + 1]; col++) {
        if (col < 0 || col >= plotW) continue;
        for (let r = 0; r < plotH; r++) {
          if (tempGrid[r][col] !== " ") {
            lineCeilings[col] = Math.min(lineCeilings[col], r);
            break;
          }
        }
      }
    }
    for (let col = 0; col < plotW; col++) {
      const ceiling = lineCeilings[col];
      for (let r = ceiling; r < plotH; r++) {
        grid[r][col] = fillChar;
      }
    }
    for (let i = 0; i < pts - 1; i++) {
      drawLineOnGrid(xCoords[i], yCoords[i], xCoords[i + 1], yCoords[i + 1], grid, pointChar, "\u2500");
    }
    for (let i = 0; i < pts; i++) {
      const x = xCoords[i];
      const y = yCoords[i];
      if (x >= 0 && x < plotW && y >= 0 && y < plotH) {
        grid[y][x] = pointChar;
      }
    }
    const rows = [];
    rows.push("     \u250C" + "\u2500".repeat(plotW) + "\u2510");
    for (let y = 0; y < plotH; y++) {
      let label = "";
      if (y === 0) label = String(maxVal).padStart(4);
      else if (y === Math.floor(plotH / 2)) label = String(Math.round(maxVal / 2)).padStart(4);
      else if (y === plotH - 1) label = "0".padStart(4);
      else label = "    ";
      rows.push(`${label} \u2502${grid[y].join("")}\u2502`);
    }
    rows.push("     \u2514" + "\u2500".repeat(plotW) + "\u2518");
    let labelLine = "      ";
    data.forEach((d, i) => {
      const x = xCoords[i];
      const name = d.label.slice(0, 3);
      const spaceBefore = x - (labelLine.length - 6);
      if (spaceBefore > 0) {
        labelLine += " ".repeat(spaceBefore);
      }
      labelLine += name;
    });
    rows.push(labelLine);
    return rows.join("\n");
  }, [data, width, height, pointChar, fillChar, showGrid]);
  return /* @__PURE__ */ jsxRuntime.jsx("pre", { className: `font-mono text-[10px] sm:text-xs leading-[1.1] select-none text-au-fg/90 whitespace-pre ${className}`, children: art });
});
var ASCIIButton = React11.forwardRef(function ASCIIButton2({ children, variant = "default", glow = false, size = "md", className = "", ...props }, ref) {
  let baseStyle = "font-mono relative inline-flex items-center justify-center transition-all focus:outline-none select-none cursor-pointer ";
  if (props.disabled) {
    baseStyle += "opacity-40 cursor-not-allowed ";
  } else {
    if (glow) {
      baseStyle += "hover:shadow-[0_0_8px_rgba(175,175,175,0.4)] ";
    }
  }
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-4 py-1.5",
    lg: "text-base px-6 py-2.5"
  }[size];
  if (variant === "default") {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        ref,
        className: `${baseStyle} ${sizeClasses} text-au-fg hover:text-au-accent active:translate-y-[1px] ${className}`,
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40 mr-1.5 font-bold", children: "[" }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "relative z-10", children }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-line/40 ml-1.5 font-bold", children: "]" })
        ]
      }
    );
  }
  if (variant === "rev") {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        ref,
        className: `${baseStyle} ${sizeClasses} border border-au-line text-au-fg hover:bg-au-fg hover:text-au-bg active:translate-y-[1px] ${className}`,
        ...props,
        children
      }
    );
  }
  if (variant === "ghost") {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        ref,
        className: `${baseStyle} ${sizeClasses} text-au-muted hover:text-au-fg hover:bg-au-line/5 active:translate-y-[1px] ${className}`,
        ...props,
        children
      }
    );
  }
  const borderStyles = {
    solid: "border border-solid border-au-line/40 hover:border-au-line",
    double: "border-2 border-double border-au-line/50 hover:border-au-line",
    dashed: "border border-dashed border-au-line/40 hover:border-au-line",
    dots: "border border-dotted border-au-line/40 hover:border-au-line"
  }[variant];
  return /* @__PURE__ */ jsxRuntime.jsx(
    "button",
    {
      ref,
      className: `${baseStyle} ${sizeClasses} ${borderStyles} text-au-fg hover:bg-au-line/5 active:translate-y-[1px] ${className}`,
      ...props,
      children
    }
  );
});
var ASCIIButtonGroup = React11.memo(function ASCIIButtonGroup2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `inline-flex items-center -space-x-px ${className}`, children });
});
var ASCIIInput = React11.forwardRef(function ASCIIInput2({ prefixLabel, glow = false, variant = "default", className = "", ...props }, ref) {
  const borderStyles = {
    default: "border-b border-dashed border-au-line/30 focus-within:border-au-line",
    solid: "border border-solid border-au-line/30 focus-within:border-au-line",
    dashed: "border border-dashed border-au-line/30 focus-within:border-au-line",
    dots: "border border-dotted border-au-line/30 focus-within:border-au-line"
  }[variant];
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: `font-mono text-sm inline-flex items-center w-full px-2 py-1.5 transition-all ${borderStyles} ${glow ? "focus-within:shadow-[0_0_8px_rgba(175,175,175,0.2)]" : ""} ${className}`,
      children: [
        prefixLabel && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted mr-2 select-none", children: prefixLabel }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "input",
          {
            ref,
            className: "bg-transparent text-au-fg placeholder:text-au-muted/40 outline-none w-full",
            ...props
          }
        )
      ]
    }
  );
});
var ASCIITextarea = React11.forwardRef(function ASCIITextarea2({ prefixLabel, glow = false, variant = "default", className = "", ...props }, ref) {
  const borderStyles = {
    default: "border border-dashed border-au-line/30 focus-within:border-au-line",
    solid: "border border-solid border-au-line/30 focus-within:border-au-line",
    dashed: "border border-dashed border-au-line/30 focus-within:border-au-line",
    dots: "border border-dotted border-au-line/30 focus-within:border-au-line"
  }[variant];
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: `font-mono text-sm flex flex-col w-full p-2 transition-all ${borderStyles} ${glow ? "focus-within:shadow-[0_0_8px_rgba(175,175,175,0.2)]" : ""} ${className}`,
      children: [
        prefixLabel && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted mb-1 text-xs select-none", children: prefixLabel }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "textarea",
          {
            ref,
            className: "bg-transparent text-au-fg placeholder:text-au-muted/40 outline-none w-full min-h-[80px] resize-y",
            ...props
          }
        )
      ]
    }
  );
});
var ASCIIInputGroup = React11.memo(function ASCIIInputGroup2({
  children,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `flex items-stretch -space-x-px w-full ${className}`, children });
});
var ASCIICheckbox = React11.forwardRef(function ASCIICheckbox2({ label, checkedChar = "x", checked, defaultChecked, onChange, className = "", ...props }, ref) {
  const [localChecked, setLocalChecked] = React11__default.default.useState(defaultChecked || false);
  const isControlled = checked !== void 0;
  const isChecked = isControlled ? checked : localChecked;
  const handleChange = (e) => {
    if (!isControlled) {
      setLocalChecked(e.target.checked);
    }
    if (onChange) {
      onChange(e);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("label", { className: `font-mono text-sm inline-flex items-center gap-2 cursor-pointer select-none ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        type: "checkbox",
        ref,
        checked: isChecked,
        onChange: handleChange,
        className: "sr-only",
        ...props
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-line font-bold transition-colors hover:text-au-accent", children: [
      "[",
      isChecked ? checkedChar : " ",
      "]"
    ] }),
    label && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: label })
  ] });
});
var ASCIISwitch = React11.forwardRef(function ASCIISwitch2({ label, variant = "slider", checked, defaultChecked, onChange, className = "", ...props }, ref) {
  const [localChecked, setLocalChecked] = React11__default.default.useState(defaultChecked || false);
  const isControlled = checked !== void 0;
  const isChecked = isControlled ? checked : localChecked;
  const handleChange = (e) => {
    if (!isControlled) {
      setLocalChecked(e.target.checked);
    }
    if (onChange) {
      onChange(e);
    }
  };
  const switchVisual = variant === "slider" ? `[${isChecked ? "\u2014o" : "o\u2014"}]` : `[${isChecked ? "ON" : "OFF"}]`;
  return /* @__PURE__ */ jsxRuntime.jsxs("label", { className: `font-mono text-sm inline-flex items-center gap-2 cursor-pointer select-none ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        type: "checkbox",
        ref,
        checked: isChecked,
        onChange: handleChange,
        className: "sr-only",
        ...props
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: `font-bold transition-colors ${isChecked ? "text-au-accent" : "text-au-muted"}`, children: switchVisual }),
    label && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: label })
  ] });
});
var RadioGroupContext = React11__default.default.createContext(null);
var ASCIIRadioGroup = React11.forwardRef(function ASCIIRadioGroup2({ value, defaultValue, name, onChange, children, className = "", ...props }, ref) {
  const [localValue, setLocalValue] = React11__default.default.useState(defaultValue);
  const isControlled = value !== void 0;
  const currentValue = isControlled ? value : localValue;
  const handleRadioChange = React11__default.default.useCallback((e) => {
    const val = e.target.value;
    if (!isControlled) {
      setLocalValue(val);
    }
    if (onChange) {
      onChange(val);
    }
  }, [isControlled, onChange]);
  const contextValue = React11__default.default.useMemo(() => ({
    value: currentValue,
    name,
    onChange: handleRadioChange
  }), [currentValue, name, handleRadioChange]);
  return /* @__PURE__ */ jsxRuntime.jsx(RadioGroupContext.Provider, { value: contextValue, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref, role: "radiogroup", className: `space-y-2 ${className}`, ...props, children }) });
});
var ASCIIRadioGroupItem = React11.forwardRef(function ASCIIRadioGroupItem2({ label, value, className = "", ...props }, ref) {
  const context = React11__default.default.useContext(RadioGroupContext);
  if (!context) {
    throw new Error("ASCIIRadioGroupItem must be used within an ASCIIRadioGroup");
  }
  const isChecked = context.value === value;
  return /* @__PURE__ */ jsxRuntime.jsxs("label", { className: `font-mono text-sm inline-flex items-center gap-2 cursor-pointer select-none ${className}`, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        type: "radio",
        ref,
        name: context.name,
        value,
        checked: isChecked,
        onChange: context.onChange,
        className: "sr-only",
        ...props
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-au-line font-bold transition-colors hover:text-au-accent", children: [
      "(",
      isChecked ? "\u25CF" : " ",
      ")"
    ] }),
    label && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-fg", children: label })
  ] });
});
var TabsContext = React11.createContext(null);
var ASCIITabs = React11.forwardRef(function ASCIITabs2({ defaultValue, value, onValueChange, children, className = "", ...props }, ref) {
  const [localValue, setLocalValue] = React11.useState(defaultValue);
  const isControlled = value !== void 0;
  const activeValue = isControlled ? value : localValue;
  const setActiveValue = (val) => {
    if (!isControlled) {
      setLocalValue(val);
    }
    if (onValueChange) {
      onValueChange(val);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(TabsContext.Provider, { value: { activeValue, setActiveValue }, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: `w-full ${className}`, ...props, children }) });
});
var ASCIITabsList = React11.forwardRef(function ASCIITabsList2({ children, className = "", ...props }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      className: `flex items-end border-b border-dashed border-au-line/20 pb-0.5 mb-4 ${className}`,
      ...props,
      children
    }
  );
});
var ASCIITabsTrigger = React11.forwardRef(function ASCIITabsTrigger2({ value, children, className = "", ...props }, ref) {
  const context = React11.useContext(TabsContext);
  if (!context) {
    throw new Error("ASCIITabsTrigger must be used within ASCIITabs");
  }
  const isActive = context.activeValue === value;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      ref,
      type: "button",
      onClick: () => context.setActiveValue(value),
      className: `font-mono text-sm px-4 py-1.5 transition-all select-none cursor-pointer focus:outline-none -mb-[1px] ${isActive ? "border-t border-x border-dashed border-au-line text-au-fg bg-au-bg relative z-10 font-bold" : "text-au-muted hover:text-au-fg border-t border-x border-transparent hover:border-au-line/20"} ${className}`,
      ...props,
      children: [
        isActive && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-accent/70 mr-1", children: ">" }),
        children
      ]
    }
  );
});
var ASCIITabsContent = React11.forwardRef(function ASCIITabsContent2({ value, children, className = "", ...props }, ref) {
  const context = React11.useContext(TabsContext);
  if (!context) {
    throw new Error("ASCIITabsContent must be used within ASCIITabs");
  }
  const isActive = context.activeValue === value;
  if (!isActive) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      role: "tabpanel",
      className: `w-full focus:outline-none animate-au-reveal ${className}`,
      ...props,
      children
    }
  );
});
var ASCIITable = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("div", { className: "w-full overflow-auto border border-dashed border-au-line/20", children: /* @__PURE__ */ jsxRuntime.jsx(
    "table",
    {
      ref,
      className: `w-full font-mono text-sm border-collapse text-left ${className}`,
      ...props
    }
  ) })
);
ASCIITable.displayName = "ASCIITable";
var ASCIITableHeader = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("thead", { ref, className: `border-b border-dashed border-au-line/30 bg-au-line/5 ${className}`, ...props })
);
ASCIITableHeader.displayName = "ASCIITableHeader";
var ASCIITableBody = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("tbody", { ref, className: `divide-y divide-dashed divide-au-line/10 ${className}`, ...props })
);
ASCIITableBody.displayName = "ASCIITableBody";
var ASCIITableRow = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    "tr",
    {
      ref,
      className: `transition-colors hover:bg-au-line/5 data-[state=selected]:bg-au-line/10 ${className}`,
      ...props
    }
  )
);
ASCIITableRow.displayName = "ASCIITableRow";
var ASCIITableHead = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    "th",
    {
      ref,
      className: `h-10 px-4 text-left align-middle font-bold text-au-muted uppercase tracking-wider text-xs ${className}`,
      ...props
    }
  )
);
ASCIITableHead.displayName = "ASCIITableHead";
var ASCIITableCell = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    "td",
    {
      ref,
      className: `p-4 align-middle text-au-fg ${className}`,
      ...props
    }
  )
);
ASCIITableCell.displayName = "ASCIITableCell";
var ASCIITableCaption = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    "caption",
    {
      ref,
      className: `mt-4 text-xs text-au-muted font-mono ${className}`,
      ...props
    }
  )
);
ASCIITableCaption.displayName = "ASCIITableCaption";
function generateRawTable(columns, data) {
  const colWidths = columns.map((col) => {
    let max = col.header.length;
    data.forEach((row) => {
      const val = row[col.accessor] !== void 0 ? String(row[col.accessor]) : "";
      if (val.length > max) {
        max = val.length;
      }
    });
    return max + 2;
  });
  const top = "\u250C" + colWidths.map((w) => "\u2500".repeat(w)).join("\u252C") + "\u2510";
  const header = "\u2502" + columns.map((col, idx) => {
    const text = col.header;
    const pad = colWidths[idx] - text.length;
    const leftPad = Math.floor(pad / 2);
    const rightPad = pad - leftPad;
    return " ".repeat(leftPad) + text + " ".repeat(rightPad);
  }).join("\u2502") + "\u2502";
  const mid = "\u251C" + colWidths.map((w) => "\u2500".repeat(w)).join("\u253C") + "\u2524";
  const rows = data.map((row) => {
    return "\u2502" + columns.map((col, idx) => {
      const val = row[col.accessor] !== void 0 ? String(row[col.accessor]) : "";
      const pad = colWidths[idx] - val.length;
      return " " + val + " ".repeat(Math.max(0, pad - 1));
    }).join("\u2502") + "\u2502";
  });
  const bot = "\u2514" + colWidths.map((w) => "\u2500".repeat(w)).join("\u2534") + "\u2518";
  return [top, header, mid, ...rows, bot].join("\n");
}
var ASCIIDataTable = React11.memo(function ASCIIDataTable2({
  columns,
  data,
  caption,
  className = "",
  variant = "table"
}) {
  if (variant === "raw") {
    const rawString = generateRawTable(columns, data);
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: `space-y-2 overflow-auto font-mono text-sm leading-relaxed text-au-fg ${className}`, children: [
      caption && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-xs text-au-muted text-center mb-1", children: caption }),
      /* @__PURE__ */ jsxRuntime.jsx("pre", { className: "p-4 border border-dashed border-au-line/20 bg-au-surface/40 whitespace-pre", children: rawString })
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: `space-y-2 ${className}`, children: /* @__PURE__ */ jsxRuntime.jsxs(ASCIITable, { children: [
    caption && /* @__PURE__ */ jsxRuntime.jsx(ASCIITableCaption, { children: caption }),
    /* @__PURE__ */ jsxRuntime.jsx(ASCIITableHeader, { children: /* @__PURE__ */ jsxRuntime.jsx(ASCIITableRow, { children: columns.map((col) => /* @__PURE__ */ jsxRuntime.jsx(ASCIITableHead, { className: col.className, children: col.header }, col.accessor)) }) }),
    /* @__PURE__ */ jsxRuntime.jsx(ASCIITableBody, { children: data.map((row, i) => /* @__PURE__ */ jsxRuntime.jsx(ASCIITableRow, { children: columns.map((col) => /* @__PURE__ */ jsxRuntime.jsx(ASCIITableCell, { className: col.className, children: row[col.accessor] !== void 0 ? String(row[col.accessor]) : "" }, col.accessor)) }, i)) })
  ] }) });
});
var AccordionContext = React11.createContext(null);
var ASCIIAccordion = React11.forwardRef(function ASCIIAccordion2({ type = "single", defaultValue, value, onValueChange, children, className = "", ...props }, ref) {
  const [localVal, setLocalVal] = React11.useState(
    defaultValue || (type === "single" ? "" : [])
  );
  const isControlled = value !== void 0;
  const currentVal = isControlled ? value : localVal;
  const handleValueChange = (itemVal) => {
    let nextVal;
    if (type === "single") {
      nextVal = currentVal === itemVal ? "" : itemVal;
    } else {
      const arr = Array.isArray(currentVal) ? currentVal : [currentVal].filter(Boolean);
      nextVal = arr.includes(itemVal) ? arr.filter((v) => v !== itemVal) : [...arr, itemVal];
    }
    if (!isControlled) {
      setLocalVal(nextVal);
    }
    if (onValueChange) {
      onValueChange(nextVal);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(AccordionContext.Provider, { value: { value: currentVal, onValueChange: handleValueChange, type }, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: `space-y-2 border border-dashed border-au-line/20 p-2 ${className}`, ...props, children }) });
});
var AccordionItemContext = React11.createContext(null);
var ASCIIAccordionItem = React11.forwardRef(function ASCIIAccordionItem2({ value, children, className = "", ...props }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(AccordionItemContext.Provider, { value, children: /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      className: `border-b border-dashed border-au-line/10 last:border-b-0 pb-2 last:pb-0 ${className}`,
      ...props,
      children
    }
  ) });
});
var ASCIIAccordionTrigger = React11.forwardRef(function ASCIIAccordionTrigger2({ children, className = "", ...props }, ref) {
  const context = React11.useContext(AccordionContext);
  const itemValue = React11.useContext(AccordionItemContext);
  if (!context || !itemValue) {
    throw new Error("ASCIIAccordionTrigger must be used within ASCIIAccordionItem");
  }
  const isOpen = context.type === "single" ? context.value === itemValue : Array.isArray(context.value) && context.value.includes(itemValue);
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      ref,
      type: "button",
      onClick: () => context.onValueChange(itemValue),
      className: `font-mono text-sm flex items-center justify-between w-full py-2 hover:text-au-accent select-none cursor-pointer focus:outline-none ${className}`,
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { children }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted text-xs font-bold", children: isOpen ? "[-] " : "[+] " })
      ]
    }
  );
});
var ASCIIAccordionContent = React11.forwardRef(function ASCIIAccordionContent2({ children, className = "", ...props }, ref) {
  const context = React11.useContext(AccordionContext);
  const itemValue = React11.useContext(AccordionItemContext);
  if (!context || !itemValue) {
    throw new Error("ASCIIAccordionContent must be used within ASCIIAccordionItem");
  }
  const isOpen = context.type === "single" ? context.value === itemValue : Array.isArray(context.value) && context.value.includes(itemValue);
  if (!isOpen) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      className: `font-mono text-xs text-au-muted/80 pl-2 pr-2 pb-2 leading-relaxed animate-au-reveal ${className}`,
      ...props,
      children
    }
  );
});
var CollapsibleContext = React11.createContext(null);
var ASCIICollapsible = React11.forwardRef(function ASCIICollapsible2({ defaultOpen = false, open, onOpenChange, children, className = "", ...props }, ref) {
  const [localOpen, setLocalOpen] = React11.useState(defaultOpen);
  const isControlled = open !== void 0;
  const currentOpen = isControlled ? open : localOpen;
  const toggle = () => {
    if (!isControlled) {
      setLocalOpen(!currentOpen);
    }
    if (onOpenChange) {
      onOpenChange(!currentOpen);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(CollapsibleContext.Provider, { value: { open: currentOpen, onOpenChange: toggle }, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: `${className}`, ...props, children }) });
});
var ASCIICollapsibleTrigger = React11.forwardRef(function ASCIICollapsibleTrigger2({ children, className = "", ...props }, ref) {
  const context = React11.useContext(CollapsibleContext);
  if (!context) {
    throw new Error("ASCIICollapsibleTrigger must be used within ASCIICollapsible");
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      ref,
      type: "button",
      onClick: context.onOpenChange,
      className: `font-mono text-sm flex items-center justify-between w-full py-1 hover:text-au-accent select-none cursor-pointer focus:outline-none ${className}`,
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { children }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted text-xs font-bold", children: context.open ? "\u25B2" : "\u25BC" })
      ]
    }
  );
});
var ASCIICollapsibleContent = React11.forwardRef(function ASCIICollapsibleContent2({ children, className = "", ...props }, ref) {
  const context = React11.useContext(CollapsibleContext);
  if (!context) {
    throw new Error("ASCIICollapsibleContent must be used within ASCIICollapsible");
  }
  if (!context.open) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      className: `font-mono text-xs text-au-muted/80 py-1.5 leading-relaxed animate-au-reveal ${className}`,
      ...props,
      children
    }
  );
});
var alertPrefixes = {
  default: "",
  info: "[i] ",
  warning: "[!] ",
  error: "[X] ",
  success: "[\u2713] "
};
var ASCIIAlert = React11.forwardRef(function ASCIIAlert2({ variant = "default", children, className = "", ...props }, ref) {
  const borderStyles = {
    default: "border-au-line/35 text-au-fg bg-au-surface/40",
    info: "border-au-line/50 text-au-fg bg-au-surface/40",
    warning: "border-au-line/70 text-au-fg bg-au-surface/45 hover:shadow-[0_0_8px_rgba(175,175,175,0.15)]",
    error: "border-au-line text-au-fg bg-au-surface/50 hover:shadow-[0_0_8px_rgba(175,175,175,0.25)]",
    success: "border-au-line/60 text-au-fg bg-au-surface/40"
  }[variant];
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      role: "alert",
      className: `font-mono text-sm border border-dashed p-4 relative ${borderStyles} ${className}`,
      ...props,
      children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex gap-2", children: [
        alertPrefixes[variant] && /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-bold select-none text-au-line", children: alertPrefixes[variant] }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex-1 space-y-1", children })
      ] })
    }
  );
});
var ASCIIAlertTitle = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("h5", { ref, className: `font-bold leading-none tracking-tight ${className}`, ...props })
);
ASCIIAlertTitle.displayName = "ASCIIAlertTitle";
var ASCIIAlertDescription = React11.forwardRef(
  ({ className = "", ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsx("div", { ref, className: `text-xs text-au-muted leading-relaxed ${className}`, ...props })
);
ASCIIAlertDescription.displayName = "ASCIIAlertDescription";
var ASCIISkeleton = React11.memo(function ASCIISkeleton2({
  char = "\u2592",
  length = 40,
  className = "",
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `animate-pulse bg-au-line/5 border border-dashed border-au-line/10 font-mono text-xs select-none p-2 text-au-muted/20 overflow-hidden leading-none ${className}`,
      ...props,
      children: children || char.repeat(length)
    }
  );
});
var spinnerFrames = ["[-]", "[\\ ]", "[|]", "[/]"];
var ASCIISpinner = React11.memo(function ASCIISpinner2({
  speedMs = 120,
  className = "",
  ...props
}) {
  const [frameIdx, setFrameIdx] = React11.useState(0);
  React11.useEffect(() => {
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % spinnerFrames.length);
    }, speedMs);
    return () => clearInterval(timer);
  }, [speedMs]);
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: `font-mono text-sm font-bold text-au-line select-none ${className}`, ...props, children: spinnerFrames[frameIdx] });
});
var ToastContext = React11.createContext(null);
var useToast = () => {
  const context = React11.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
};
var ToastProvider = ({ children }) => {
  const [toasts, setToasts] = React11.useState([]);
  const toast = React11__default.default.useCallback(
    ({ title, description, variant = "default", duration = 4e3 }) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, title, description, variant, duration }]);
      if (duration > 0) {
        setTimeout(() => {
          dismiss(id);
        }, duration);
      }
    },
    []
  );
  const dismiss = React11__default.default.useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);
  return /* @__PURE__ */ jsxRuntime.jsxs(ToastContext.Provider, { value: { toast, toasts, dismiss }, children: [
    children,
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "fixed bottom-6 right-6 z-[200] max-w-sm w-full space-y-3 pointer-events-none", children: toasts.map((t) => /* @__PURE__ */ jsxRuntime.jsx("div", { className: "pointer-events-auto animate-au-reveal", children: /* @__PURE__ */ jsxRuntime.jsx(ASCIIAlert, { variant: t.variant, className: "border-solid! bg-au-bg!", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex justify-between items-start", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "space-y-1", children: [
        t.title && /* @__PURE__ */ jsxRuntime.jsx(ASCIIAlertTitle, { children: t.title }),
        t.description && /* @__PURE__ */ jsxRuntime.jsx(ASCIIAlertDescription, { children: t.description })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(
        "button",
        {
          onClick: () => dismiss(t.id),
          className: "text-xs text-au-muted hover:text-au-fg font-bold cursor-pointer select-none ml-2 border border-transparent hover:border-dashed hover:border-au-line/20 px-1 focus:outline-none",
          children: "[x]"
        }
      )
    ] }) }) }, t.id)) })
  ] });
};
var DialogContext = React11.createContext(null);
var ASCIIDialog = ({ open, onOpenChange, defaultOpen = false, children }) => {
  const [localOpen, setLocalOpen] = React11.useState(defaultOpen);
  const isControlled = open !== void 0;
  const currentOpen = isControlled ? open : localOpen;
  const setOpen = (val) => {
    if (!isControlled) {
      setLocalOpen(val);
    }
    if (onOpenChange) {
      onOpenChange(val);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(DialogContext.Provider, { value: { open: currentOpen, setOpen }, children });
};
var ASCIIDialogTrigger = ({ children }) => {
  const context = React11.useContext(DialogContext);
  if (!context) throw new Error("ASCIIDialogTrigger must be used within ASCIIDialog");
  const child = React11__default.default.Children.only(children);
  return React11__default.default.cloneElement(child, {
    onClick: (e) => {
      context.setOpen(true);
      if (child.props.onClick) {
        child.props.onClick(e);
      }
    }
  });
};
var ASCIIDialogContent = React11.forwardRef(function ASCIIDialogContent2({ children, className = "", ...props }, ref) {
  const context = React11.useContext(DialogContext);
  if (!context) throw new Error("ASCIIDialogContent must be used within ASCIIDialog");
  if (!context.open) return null;
  const content = /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "fixed inset-0 z-150 flex items-center justify-center font-mono", children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: "absolute inset-0 bg-au-bg/85 backdrop-blur-xs cursor-pointer",
        onClick: () => context.setOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        ref,
        className: `relative max-w-lg w-full mx-4 bg-au-surface border border-solid border-au-line p-6 shadow-2xl animate-au-reveal ${className}`,
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              className: "absolute -right-2 -bottom-2 w-full h-full border border-dashed border-au-line/10 bg-au-line/5 select-none overflow-hidden leading-none text-[8px] text-au-line/20 pointer-events-none p-1",
              style: { zIndex: -1 },
              children: Array.from({ length: 40 }).map((_, i) => /* @__PURE__ */ jsxRuntime.jsx("div", { className: "whitespace-nowrap overflow-hidden", children: "\u2591\u2592".repeat(80) }, i))
            }
          ),
          children
        ]
      }
    )
  ] });
  return typeof document !== "undefined" ? reactDom.createPortal(content, document.body) : null;
});
var ASCIIDialogClose = ({ children }) => {
  const context = React11.useContext(DialogContext);
  if (!context) throw new Error("ASCIIDialogClose must be used within ASCIIDialog");
  const child = React11__default.default.Children.only(children);
  return React11__default.default.cloneElement(child, {
    onClick: (e) => {
      context.setOpen(false);
      if (child.props.onClick) {
        child.props.onClick(e);
      }
    }
  });
};
var ASCIIAlertDialog = ASCIIDialog;
var ASCIIAlertDialogTrigger = ASCIIDialogTrigger;
var ASCIIAlertDialogClose = ASCIIDialogClose;
var ASCIIAlertDialogContent = React11.forwardRef(
  function ASCIIAlertDialogContent2({ title, description, cancelText = "CANCEL", confirmText = "CONFIRM", onConfirm, className = "", ...props }, ref) {
    return /* @__PURE__ */ jsxRuntime.jsx(ASCIIDialogContent, { ref, className: `max-w-md ${className}`, ...props, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "border-b border-dashed border-au-line/15 pb-2 mb-2 font-bold text-sm text-au-line uppercase tracking-wider", children: "[ ! ] ALERT CONFIRMATION" }),
      /* @__PURE__ */ jsxRuntime.jsx("h4", { className: "text-base font-bold text-au-fg", children: title }),
      description && /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-xs text-au-muted leading-relaxed", children: description }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex justify-end gap-3 pt-4 border-t border-dashed border-au-line/15", children: [
        /* @__PURE__ */ jsxRuntime.jsx(ASCIIDialogClose, { children: /* @__PURE__ */ jsxRuntime.jsxs("button", { className: "font-mono text-xs px-3 py-1.5 border border-dashed border-au-line/35 hover:border-au-line text-au-fg cursor-pointer select-none focus:outline-none", children: [
          "[ ",
          cancelText,
          " ]"
        ] }) }),
        /* @__PURE__ */ jsxRuntime.jsxs(
          "button",
          {
            onClick: () => {
              onConfirm();
            },
            className: "font-mono text-xs px-3 py-1.5 border border-solid border-au-line bg-au-fg text-au-bg hover:bg-au-accent cursor-pointer select-none focus:outline-none",
            children: [
              "[ ",
              confirmText,
              " ]"
            ]
          }
        )
      ] })
    ] }) });
  }
);
var SheetContext = React11.createContext(null);
var ASCIISheet = ({ open, onOpenChange, defaultOpen = false, children }) => {
  const [localOpen, setLocalOpen] = React11.useState(defaultOpen);
  const isControlled = open !== void 0;
  const currentOpen = isControlled ? open : localOpen;
  const setOpen = (val) => {
    if (!isControlled) {
      setLocalOpen(val);
    }
    if (onOpenChange) {
      onOpenChange(val);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(SheetContext.Provider, { value: { open: currentOpen, setOpen }, children });
};
var ASCIISheetTrigger = ({ children }) => {
  const context = React11.useContext(SheetContext);
  if (!context) throw new Error("ASCIISheetTrigger must be used within ASCIISheet");
  const child = React11__default.default.Children.only(children);
  return React11__default.default.cloneElement(child, {
    onClick: (e) => {
      context.setOpen(true);
      if (child.props.onClick) {
        child.props.onClick(e);
      }
    }
  });
};
var ASCIISheetContent = React11.forwardRef(function ASCIISheetContent2({ side = "right", children, className = "", ...props }, ref) {
  const context = React11.useContext(SheetContext);
  if (!context) throw new Error("ASCIISheetContent must be used within ASCIISheet");
  if (!context.open) return null;
  const sideClasses = {
    left: "left-0 border-r border-solid h-full max-w-sm w-full",
    right: "right-0 border-l border-solid h-full max-w-sm w-full"
  }[side];
  const animateClass = "animate-au-reveal";
  const content = /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "fixed inset-0 z-150 font-mono", children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: "absolute inset-0 bg-au-bg/75 backdrop-blur-xs cursor-pointer",
        onClick: () => context.setOpen(false)
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        ref,
        className: `absolute top-0 bottom-0 bg-au-surface border-au-line p-6 shadow-2xl flex flex-col ${sideClasses} ${animateClass} ${className}`,
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-end mb-4", children: /* @__PURE__ */ jsxRuntime.jsx(
            "button",
            {
              onClick: () => context.setOpen(false),
              className: "text-xs text-au-muted hover:text-au-fg font-bold cursor-pointer select-none border border-transparent hover:border-dashed hover:border-au-line/20 px-2 py-0.5 focus:outline-none",
              children: "[ CLOSE ]"
            }
          ) }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex-1 overflow-auto", children })
        ]
      }
    )
  ] });
  return typeof document !== "undefined" ? reactDom.createPortal(content, document.body) : null;
});
var ASCIIBreadcrumb = React11.forwardRef(function ASCIIBreadcrumb2({ children, className = "", ...props }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx("nav", { ref, "aria-label": "breadcrumb", className: `font-mono text-sm ${className}`, ...props, children: /* @__PURE__ */ jsxRuntime.jsx("ol", { className: "flex flex-wrap items-center gap-1.5 text-au-muted", children }) });
});
var ASCIIBreadcrumbItem = React11.forwardRef(function ASCIIBreadcrumbItem2({ children, active = false, className = "", ...props }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "li",
    {
      ref,
      className: `inline-flex items-center gap-1.5 ${active ? "text-au-fg font-bold" : "hover:text-au-fg transition-colors"} ${className}`,
      ...props,
      children
    }
  );
});
var ASCIIBreadcrumbSeparator = React11.memo(function ASCIIBreadcrumbSeparator2({
  children = ">",
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntime.jsx("li", { role: "presentation", "aria-hidden": "true", className: `text-au-line/30 text-xs select-none ${className}`, children });
});
var SelectContext = React11.createContext(null);
var ASCIISelect = ({ value, defaultValue, onValueChange, children }) => {
  const [localVal, setLocalVal] = React11.useState(defaultValue || "");
  const [open, setOpen] = React11.useState(false);
  const [triggerLabel, setTriggerLabel] = React11.useState("");
  const isControlled = value !== void 0;
  const currentVal = isControlled ? value : localVal;
  const containerRef = React11.useRef(null);
  const handleValueChange = (val) => {
    if (!isControlled) {
      setLocalVal(val);
    }
    if (onValueChange) {
      onValueChange(val);
    }
    setOpen(false);
  };
  React11.useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  return /* @__PURE__ */ jsxRuntime.jsx(SelectContext.Provider, { value: { value: currentVal, onValueChange: handleValueChange, open, setOpen, triggerLabel, setTriggerLabel }, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref: containerRef, className: "relative font-mono text-sm inline-block w-full max-w-[220px]", children }) });
};
var ASCIISelectTrigger = React11.forwardRef(
  function ASCIISelectTrigger2({ className = "", placeholder = "Select option...", ...props }, ref) {
    const context = React11.useContext(SelectContext);
    if (!context) throw new Error("ASCIISelectTrigger must be used within ASCIISelect");
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        ref,
        type: "button",
        onClick: () => context.setOpen(!context.open),
        className: `w-full text-left flex items-center justify-between border border-dashed border-au-line/30 focus:border-au-line px-3 py-1.5 hover:bg-au-line/5 select-none cursor-pointer focus:outline-none ${className}`,
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: context.triggerLabel ? "text-au-fg" : "text-au-muted/50", children: context.triggerLabel || placeholder }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-au-muted text-xs ml-2 select-none", children: context.open ? "\u25B2" : "\u25BC" })
        ]
      }
    );
  }
);
var ASCIISelectContent = ({ children, className = "" }) => {
  const context = React11.useContext(SelectContext);
  if (!context) throw new Error("ASCIISelectContent must be used within ASCIISelect");
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: `absolute left-0 right-0 mt-1 z-130 bg-au-surface border border-solid border-au-line p-1 shadow-xl max-h-60 overflow-auto animate-au-reveal ${className}`,
      style: { display: context.open ? "block" : "none" },
      children
    }
  );
};
var ASCIISelectItem = React11.forwardRef(function ASCIISelectItem2({ value, children, className = "", ...props }, ref) {
  const context = React11.useContext(SelectContext);
  if (!context) throw new Error("ASCIISelectItem must be used within ASCIISelect");
  const isSelected = context.value === value;
  React11.useEffect(() => {
    if (isSelected) {
      context.setTriggerLabel(children);
    }
  }, [isSelected, children]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref,
      role: "option",
      "aria-selected": isSelected,
      onClick: () => context.onValueChange(value),
      className: `px-3 py-1 text-xs transition-colors cursor-pointer select-none ${isSelected ? "bg-au-fg text-au-bg font-bold" : "text-au-muted hover:text-au-fg hover:bg-au-line/5"} ${className}`,
      ...props,
      children: isSelected ? `> ${children}` : `  ${children}`
    }
  );
});
var ASCIISlider = React11.forwardRef(function ASCIISlider2({ value, defaultValue = 0, min = 0, max = 100, step = 1, length = 15, onChange, className = "", ...props }, ref) {
  const [localVal, setLocalVal] = React11.useState(defaultValue);
  const isControlled = value !== void 0;
  const currentVal = isControlled ? value : localVal;
  const barRef = React11.useRef(null);
  const trackRef = React11.useRef(null);
  const calculateNewValue = (clientX) => {
    if (!trackRef.current) return currentVal;
    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width === 0) return currentVal;
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const rawVal = min + pct * (max - min);
    const steppedVal = Math.round(rawVal / step) * step;
    return Math.max(min, Math.min(max, steppedVal));
  };
  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const newVal = calculateNewValue(e.clientX);
    updateValue(newVal);
  };
  const handlePointerMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      const newVal = calculateNewValue(e.clientX);
      updateValue(newVal);
    }
  };
  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };
  const handleKeyDown = (e) => {
    let newVal = currentVal;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        newVal = Math.min(max, currentVal + step);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        newVal = Math.max(min, currentVal - step);
        break;
      case "Home":
        newVal = min;
        break;
      case "End":
        newVal = max;
        break;
      case "PageUp":
        newVal = Math.min(max, currentVal + 10 * step);
        break;
      case "PageDown":
        newVal = Math.max(min, currentVal - 10 * step);
        break;
      default:
        return;
    }
    e.preventDefault();
    updateValue(newVal);
  };
  const updateValue = (newVal) => {
    if (!isControlled) {
      setLocalVal(newVal);
    }
    if (onChange) {
      onChange(newVal);
    }
  };
  const clampedVal = Math.max(min, Math.min(max, currentVal));
  const percent = (clampedVal - min) / (max - min);
  const handleIndex = Math.round(percent * (length - 1));
  const sliderBar = Array.from({ length }).map((_, i) => {
    if (i === handleIndex) return "[\u25CF]";
    return "\u2500";
  }).join("");
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ref: (node) => {
        barRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      tabIndex: 0,
      role: "slider",
      "aria-valuemin": min,
      "aria-valuemax": max,
      "aria-valuenow": Math.round(clampedVal),
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onKeyDown: handleKeyDown,
      className: `font-mono text-sm inline-flex items-center gap-3 select-none cursor-pointer touch-none outline-none focus-visible:outline-dashed focus-visible:outline-1 focus-visible:outline-au-line/50 focus-visible:outline-offset-2 ${className}`,
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "span",
          {
            ref: trackRef,
            className: "text-au-line/60 font-bold hover:text-au-accent transition-colors font-mono tracking-tighter flex-none w-fit inline-block",
            children: sliderBar
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-xs text-au-muted min-w-[36px]", children: [
          Math.round(clampedVal),
          "%"
        ] })
      ]
    }
  );
});
function useAsciiReveal({
  threshold = 0.12,
  rootMargin = "0px 0px -40px 0px",
  triggerOnce = true
} = {}) {
  const ref = React11.useRef(null);
  const [isVisible, setIsVisible] = React11.useState(false);
  React11.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) observer.unobserve(entry.target);
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);
  return { ref, isVisible };
}

// src/utils/ascii.ts
function asciiProgress(percent, length = 20, filled = "\u2588", empty = "\u2591") {
  const clamped = Math.max(0, Math.min(100, percent));
  const filledCount = Math.round(clamped / 100 * length);
  const emptyCount = length - filledCount;
  return filled.repeat(filledCount) + empty.repeat(emptyCount);
}
function lineNum(n, pad = 2) {
  return String(n).padStart(pad, "0");
}
function asciiLine(width, char = "\u2500") {
  return char.repeat(width);
}
function asciiBox(content, width = 40) {
  const top = "\u250C" + "\u2500".repeat(width - 2) + "\u2510";
  const bottom = "\u2514" + "\u2500".repeat(width - 2) + "\u2518";
  const lines = content.map((line) => {
    const padded = line.padEnd(width - 4);
    return "\u2502 " + padded + " \u2502";
  });
  return [top, ...lines, bottom].join("\n");
}
function truncate(str, max) {
  if (str.length <= max) return str;
  return str.slice(0, max - 1) + "\u2026";
}
function centerText(text, width) {
  const padding = Math.max(0, width - text.length);
  const left = Math.floor(padding / 2);
  const right = padding - left;
  return " ".repeat(left) + text + " ".repeat(right);
}
function arrow(direction = "right") {
  const arrows = {
    right: "\u2192",
    left: "\u2190",
    up: "\u2191",
    down: "\u2193"
  };
  return arrows[direction];
}
function clamp2(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

exports.ASCIIAbout = ASCIIAbout;
exports.ASCIIAccordion = ASCIIAccordion;
exports.ASCIIAccordionContent = ASCIIAccordionContent;
exports.ASCIIAccordionItem = ASCIIAccordionItem;
exports.ASCIIAccordionTrigger = ASCIIAccordionTrigger;
exports.ASCIIAlert = ASCIIAlert;
exports.ASCIIAlertDescription = ASCIIAlertDescription;
exports.ASCIIAlertDialog = ASCIIAlertDialog;
exports.ASCIIAlertDialogClose = ASCIIAlertDialogClose;
exports.ASCIIAlertDialogContent = ASCIIAlertDialogContent;
exports.ASCIIAlertDialogTrigger = ASCIIAlertDialogTrigger;
exports.ASCIIAlertTitle = ASCIIAlertTitle;
exports.ASCIIAreaChart = ASCIIAreaChart;
exports.ASCIIArtText = ASCIIArtText;
exports.ASCIIBarChart = ASCIIBarChart;
exports.ASCIIBarChartV = ASCIIBarChartV;
exports.ASCIIBorder = ASCIIBorder;
exports.ASCIIBorderSVG = ASCIIBorderSVG;
exports.ASCIIBox = ASCIIBox;
exports.ASCIIBoxSVG = ASCIIBoxSVG;
exports.ASCIIBreadcrumb = ASCIIBreadcrumb;
exports.ASCIIBreadcrumbItem = ASCIIBreadcrumbItem;
exports.ASCIIBreadcrumbSeparator = ASCIIBreadcrumbSeparator;
exports.ASCIIButton = ASCIIButton;
exports.ASCIIButtonGroup = ASCIIButtonGroup;
exports.ASCIICard = ASCIICard;
exports.ASCIICardDescription = ASCIICardDescription;
exports.ASCIICardGrid = ASCIICardGrid;
exports.ASCIICardIcon = ASCIICardIcon;
exports.ASCIICardNumber = ASCIICardNumber;
exports.ASCIICardSubtitle = ASCIICardSubtitle;
exports.ASCIICardTags = ASCIICardTags;
exports.ASCIICardTitle = ASCIICardTitle;
exports.ASCIICaseStudy = ASCIICaseStudy;
exports.ASCIICheckbox = ASCIICheckbox;
exports.ASCIICollapsible = ASCIICollapsible;
exports.ASCIICollapsibleContent = ASCIICollapsibleContent;
exports.ASCIICollapsibleTrigger = ASCIICollapsibleTrigger;
exports.ASCIIComment = ASCIIComment;
exports.ASCIIContact = ASCIIContact;
exports.ASCIIContactItem = ASCIIContactItem;
exports.ASCIIContactTerminal = ASCIIContactTerminal;
exports.ASCIICorner = ASCIICorner;
exports.ASCIICursor = ASCIICursor;
exports.ASCIIDataTable = ASCIIDataTable;
exports.ASCIIDialog = ASCIIDialog;
exports.ASCIIDialogClose = ASCIIDialogClose;
exports.ASCIIDialogContent = ASCIIDialogContent;
exports.ASCIIDialogTrigger = ASCIIDialogTrigger;
exports.ASCIIDivider = ASCIIDivider;
exports.ASCIIDotArt = ASCIIDotArt;
exports.ASCIIFloatingPanels = ASCIIFloatingPanels;
exports.ASCIIFooter = ASCIIFooter;
exports.ASCIIFrame = ASCIIFrame;
exports.ASCIIHero = ASCIIHero;
exports.ASCIIInput = ASCIIInput;
exports.ASCIIInputGroup = ASCIIInputGroup;
exports.ASCIILine = ASCIILine;
exports.ASCIILineChart = ASCIILineChart;
exports.ASCIILiveMetrics = ASCIILiveMetrics;
exports.ASCIILogoBox = ASCIILogoBox;
exports.ASCIILogoCard = ASCIILogoCard;
exports.ASCIILogoGrid = ASCIILogoGrid;
exports.ASCIINav = ASCIINav;
exports.ASCIINumberLabel = ASCIINumberLabel;
exports.ASCIIOrbitalRings = ASCIIOrbitalRings;
exports.ASCIIPieChart = ASCIIPieChart;
exports.ASCIIPortrait = ASCIIPortrait;
exports.ASCIIProgress = ASCIIProgress;
exports.ASCIIProgressGroup = ASCIIProgressGroup;
exports.ASCIIPrompt = ASCIIPrompt;
exports.ASCIIRadioGroup = ASCIIRadioGroup;
exports.ASCIIRadioGroupItem = ASCIIRadioGroupItem;
exports.ASCIIResearchLogs = ASCIIResearchLogs;
exports.ASCIIRevealSection = ASCIIRevealSection;
exports.ASCIISelect = ASCIISelect;
exports.ASCIISelectContent = ASCIISelectContent;
exports.ASCIISelectItem = ASCIISelectItem;
exports.ASCIISelectTrigger = ASCIISelectTrigger;
exports.ASCIISheet = ASCIISheet;
exports.ASCIISheetContent = ASCIISheetContent;
exports.ASCIISheetTrigger = ASCIISheetTrigger;
exports.ASCIISkeleton = ASCIISkeleton;
exports.ASCIISlider = ASCIISlider;
exports.ASCIISpinner = ASCIISpinner;
exports.ASCIIStatBox = ASCIIStatBox;
exports.ASCIISwitch = ASCIISwitch;
exports.ASCIITable = ASCIITable;
exports.ASCIITableBody = ASCIITableBody;
exports.ASCIITableCaption = ASCIITableCaption;
exports.ASCIITableCell = ASCIITableCell;
exports.ASCIITableHead = ASCIITableHead;
exports.ASCIITableHeader = ASCIITableHeader;
exports.ASCIITableRow = ASCIITableRow;
exports.ASCIITabs = ASCIITabs;
exports.ASCIITabsContent = ASCIITabsContent;
exports.ASCIITabsList = ASCIITabsList;
exports.ASCIITabsTrigger = ASCIITabsTrigger;
exports.ASCIITag = ASCIITag;
exports.ASCIITechIcon = ASCIITechIcon;
exports.ASCIITechStack = ASCIITechStack;
exports.ASCIITextarea = ASCIITextarea;
exports.ToastProvider = ToastProvider;
exports.arrow = arrow;
exports.asciiBox = asciiBox;
exports.asciiLine = asciiLine;
exports.asciiProgress = asciiProgress;
exports.centerText = centerText;
exports.clamp = clamp2;
exports.lineNum = lineNum;
exports.truncate = truncate;
exports.useAsciiReveal = useAsciiReveal;
exports.useToast = useToast;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map