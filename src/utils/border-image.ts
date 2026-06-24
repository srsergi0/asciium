// Border-image frame variants for ASCII UI
// SVG color hardcoded — currentColor doesn't resolve in data-URI border-image

// ─── Shared edges (same for both variants) ─────────────────────
const EDGES = `<line x1="13" y1="6" x2="23" y2="6" stroke-dasharray="7 3"/><line x1="13" y1="30" x2="23" y2="30" stroke-dasharray="7 3"/><line x1="6" y1="13" x2="6" y2="23" stroke-dasharray="7 3"/><line x1="30" y1="13" x2="30" y2="23" stroke-dasharray="7 3"/>`;

// ─── Corner variants ──────────────────────────────────────────
const CORNERS_RECORD = {
  frame: `<line x1="2.5" y1="6" x2="9.5" y2="6"/><line x1="6" y1="2.5" x2="6" y2="9.5"/><line x1="26.5" y1="6" x2="33.5" y2="6"/><line x1="30" y1="2.5" x2="30" y2="9.5"/><line x1="2.5" y1="30" x2="9.5" y2="30"/><line x1="6" y1="26.5" x2="6" y2="33.5"/><line x1="26.5" y1="30" x2="33.5" y2="30"/><line x1="30" y1="26.5" x2="30" y2="33.5"/>`,
  "frame-l": `<line x1="6" y1="6" x2="12" y2="6"/><line x1="6" y1="6" x2="6" y2="12"/><line x1="30" y1="6" x2="24" y2="6"/><line x1="30" y1="6" x2="30" y2="12"/><line x1="6" y1="30" x2="12" y2="30"/><line x1="6" y1="30" x2="6" y2="24"/><line x1="30" y1="30" x2="24" y2="30"/><line x1="30" y1="30" x2="30" y2="24"/>`,
} as const;

function makeSVG(corners: string): string {
  const lcap = corners.includes("2.5") ? " stroke-linecap=\"round\"" : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 36 36"><g fill="none" stroke="#afafaf" stroke-width="1.5"${lcap}>${corners}${EDGES}</g></svg>`;
}

export type FrameVariant = keyof typeof CORNERS_RECORD;

const DATA: Record<FrameVariant, string> = {
  frame: `data:image/svg+xml;base64,${btoa(makeSVG(CORNERS_RECORD.frame))}`,
  "frame-l": `data:image/svg+xml;base64,${btoa(makeSVG(CORNERS_RECORD["frame-l"]))}`,
};

export function getFrameBorderStyle(variant: FrameVariant = "frame") {
  return {
    borderImageSource: `url("${DATA[variant]}")`,
    borderImageSlice: "12",
    borderImageWidth: "12px",
    borderImageRepeat: "round",
    borderWidth: "12px",
    borderStyle: "solid",
    borderColor: "transparent",
  } as const;
}

export const ASCII_BOX_BORDER_STYLE = getFrameBorderStyle("frame");
