import React, { memo, useMemo } from "react";

// ─── Slope-based Bresenham line drawing helper ─────────────────
function drawLineOnGrid(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  grid: string[][],
  pointChar: string,
  lineCharDefault: string
) {
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  let x = x0;
  let y = y0;

  // Calculate segment slope to pick a fitting character
  const deltaX = x1 - x0;
  const deltaY = y1 - y0;
  let lineSymbol = lineCharDefault;

  if (deltaX !== 0) {
    const slope = -deltaY / deltaX; // Invert Y axis for screen coordinate mapping
    if (Math.abs(slope) < 0.25) {
      lineSymbol = "─";
    } else if (slope >= 0.25 && slope < 1.8) {
      lineSymbol = "╱";
    } else if (slope <= -0.25 && slope > -1.8) {
      lineSymbol = "╲";
    } else {
      lineSymbol = "│";
    }
  } else {
    lineSymbol = "│";
  }

  while (true) {
    if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) {
      // Don't overwrite point markers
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

// Helper to clamp values
function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

// ─── 1. Improved ASCII Pie Chart ──────────────────────────────
interface PieData {
  label: string;
  value: number;
}

interface ASCIIPieChartProps {
  data: PieData[];
  size?: number;
  donut?: boolean;
  className?: string;
}

// Dense retro styling blocks
const PIE_SHADES = ["█", "▓", "▒", "░", "■", "▞", "▚", "┼"];

export const ASCIIPieChart = memo(function ASCIIPieChart({
  data,
  size = 17,
  donut = false,
  className = "",
}: ASCIIPieChartProps) {
  const totalVal = useMemo(() => data.reduce((s, d) => s + d.value, 0) || 1, [data]);

  const art = useMemo(() => {
    // Force odd size to make it perfectly centered
    const s = size % 2 === 0 ? size + 1 : size;
    const grid: string[][] = Array.from({ length: s }, () => Array(s).fill(" "));
    const cx = (s - 1) / 2;
    const cy = cx;
    const R = (s - 1) / 2;
    const innerR = donut ? R * 0.4 : 0;

    // Precalculate segments
    let cum = 0;
    const segments: { start: number; end: number; idx: number }[] = [];
    data.forEach((d, i) => {
      const pct = d.value / totalVal;
      segments.push({
        start: cum,
        end: cum + pct * Math.PI * 2,
        idx: i,
      });
      cum += pct * Math.PI * 2;
    });

    // Fill grid with coordinates
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const dx = x - cx;
        const dy = y - cy;
        // Adjust for typical character aspect ratio in monospace (~0.6-0.65)
        const dist = Math.sqrt(dx * dx * 1.6 + dy * dy);

        // Circular outer boundary outlines
        if (Math.abs(dist - R) < 0.45) {
          grid[y][x] = "o";
          continue;
        }

        // Circular inner boundary for donuts
        if (donut && Math.abs(dist - innerR) < 0.45) {
          grid[y][x] = "·";
          continue;
        }

        if (dist > R || dist < innerR) continue;

        // Calculate angle (shifted so 12 o'clock is 0)
        const angle = (Math.atan2(dy, dx * 1.2) + Math.PI * 2.5) % (Math.PI * 2);

        // Map angle to segment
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

  return (
    <div className={`font-mono text-[9px] sm:text-[11px] leading-[0.8] whitespace-pre select-none ${className}`}>
      <pre className="text-au-fg/90 mb-3">{art}</pre>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] sm:text-xs">
        {data.map((d, i) => (
          <span key={d.label} className="flex items-center gap-1.5 text-au-muted">
            <span className="text-au-fg">{PIE_SHADES[i % PIE_SHADES.length]}</span>
            <span className="font-bold text-au-fg/80">{d.label}</span>
            <span className="text-au-accent">({Math.round((d.value / totalVal) * 100)}%)</span>
          </span>
        ))}
      </div>
    </div>
  );
});

// ─── 2. Improved ASCII Bar Chart (Vertical) ───────────────────
interface BarData {
  label: string;
  value: number;
}

interface ASCIIBarChartVProps {
  data: BarData[];
  width?: number;
  height?: number;
  className?: string;
  showGrid?: boolean;
}

const BAR_SHADES = ["█", "▓", "▒", "░"];

export const ASCIIBarChartV = memo(function ASCIIBarChartV({
  data,
  width = 40,
  height = 14,
  className = "",
  showGrid = true,
}: ASCIIBarChartVProps) {
  const art = useMemo(() => {
    if (data.length === 0) return "[no data]";
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const plotW = width - 8; // padding for Y axis label & borders
    const plotH = height - 3; // padding for X labels and borders

    const cols = data.length;
    const colSpace = Math.floor(plotW / cols);
    const barW = Math.max(1, colSpace - 1); // gap of 1

    const grid: string[][] = Array.from({ length: plotH }, () => Array(plotW).fill(" "));

    // 1. Draw background grid dots
    if (showGrid) {
      for (let y = 0; y < plotH; y++) {
        for (let x = 0; x < plotW; x++) {
          if (y % 3 === 0 && x % 4 === 0) {
            grid[y][x] = "·";
          }
        }
      }
    }

    // 2. Draw bars with shading based on heights
    data.forEach((d, i) => {
      const barH = Math.round((d.value / maxVal) * plotH);
      const xStart = i * colSpace + Math.floor((colSpace - barW) / 2);

      for (let by = 0; by < barH && by < plotH; by++) {
        const y = plotH - 1 - by;
        // Shade based on height level
        const shadeIndex = clamp(Math.floor((by / plotH) * BAR_SHADES.length), 0, BAR_SHADES.length - 1);
        const shadeChar = BAR_SHADES[shadeIndex];

        for (let bx = 0; bx < barW; bx++) {
          const x = xStart + bx;
          if (x >= 0 && x < plotW) {
            grid[y][x] = shadeChar;
          }
        }
      }
    });

    // 3. Construct framed visual columns
    const rows: string[] = [];
    rows.push("     ┌" + "─".repeat(plotW) + "┐");

    for (let y = 0; y < plotH; y++) {
      // Calculate Y axis label
      let label = "";
      if (y === 0) label = String(maxVal).padStart(4);
      else if (y === Math.floor(plotH / 2)) label = String(Math.round(maxVal / 2)).padStart(4);
      else if (y === plotH - 1) label = "0".padStart(4);
      else label = "    ";

      rows.push(`${label} │${grid[y].join("")}│`);
    }

    rows.push("     └" + "─".repeat(plotW) + "┘");

    // 4. Generate aligned X labels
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

  return (
    <pre className={`font-mono text-[10px] sm:text-xs leading-[1.1] select-none text-au-fg/90 whitespace-pre ${className}`}>
      {art}
    </pre>
  );
});

// ─── 3. Improved ASCII Line Chart ─────────────────────────────
interface LineData {
  label: string;
  value: number;
}

interface ASCIILineChartProps {
  data: LineData[];
  width?: number;
  height?: number;
  className?: string;
  pointChar?: string;
  showGrid?: boolean;
}

export const ASCIILineChart = memo(function ASCIILineChart({
  data,
  width = 44,
  height = 14,
  className = "",
  pointChar = "●",
  showGrid = true,
}: ASCIILineChartProps) {
  const art = useMemo(() => {
    if (data.length < 2) return "[need ≥2 data points]";
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const plotW = width - 8;
    const plotH = height - 3;
    const pts = data.length;

    const grid: string[][] = Array.from({ length: plotH }, () => Array(plotW).fill(" "));

    // 1. Draw dot matrix grid
    if (showGrid) {
      for (let y = 0; y < plotH; y++) {
        for (let x = 0; x < plotW; x++) {
          if (y % 2 === 0 && x % 4 === 0) {
            grid[y][x] = "·";
          }
        }
      }
    }

    const xCoords: number[] = [];
    const yCoords: number[] = [];

    data.forEach((d, i) => {
      const x = Math.round((i / (pts - 1)) * (plotW - 1));
      const y = Math.round(plotH - 1 - (d.value / maxVal) * (plotH - 1));
      xCoords.push(clamp(x, 0, plotW - 1));
      yCoords.push(clamp(y, 0, plotH - 1));
    });

    // 2. Draw slope-based line segments
    for (let i = 0; i < pts - 1; i++) {
      drawLineOnGrid(xCoords[i], yCoords[i], xCoords[i + 1], yCoords[i + 1], grid, pointChar, "┈");
    }

    // 3. Overlay points on top
    for (let i = 0; i < pts; i++) {
      const x = xCoords[i];
      const y = yCoords[i];
      if (x >= 0 && x < plotW && y >= 0 && y < plotH) {
        grid[y][x] = pointChar;
      }
    }

    // 4. Wrap inside framed borders
    const rows: string[] = [];
    rows.push("     ┌" + "─".repeat(plotW) + "┐");

    for (let y = 0; y < plotH; y++) {
      let label = "";
      if (y === 0) label = String(maxVal).padStart(4);
      else if (y === Math.floor(plotH / 2)) label = String(Math.round(maxVal / 2)).padStart(4);
      else if (y === plotH - 1) label = "0".padStart(4);
      else label = "    ";

      rows.push(`${label} │${grid[y].join("")}│`);
    }

    rows.push("     └" + "─".repeat(plotW) + "┘");

    // 5. Add aligned labels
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

  return (
    <pre className={`font-mono text-[10px] sm:text-xs leading-[1.1] select-none text-au-fg/90 whitespace-pre ${className}`}>
      {art}
    </pre>
  );
});

// ─── 4. Improved ASCII Area Chart ─────────────────────────────
interface ASCIIAreaChartProps {
  data: LineData[];
  width?: number;
  height?: number;
  className?: string;
  pointChar?: string;
  fillChar?: string;
  showGrid?: boolean;
}

export const ASCIIAreaChart = memo(function ASCIIAreaChart({
  data,
  width = 44,
  height = 14,
  className = "",
  pointChar = "●",
  fillChar = "▒",
  showGrid = true,
}: ASCIIAreaChartProps) {
  const art = useMemo(() => {
    if (data.length < 2) return "[need ≥2 data points]";
    const maxVal = Math.max(...data.map((d) => d.value), 1);
    const plotW = width - 8;
    const plotH = height - 3;
    const pts = data.length;

    const grid: string[][] = Array.from({ length: plotH }, () => Array(plotW).fill(" "));

    // 1. Draw baseline grid dots
    if (showGrid) {
      for (let y = 0; y < plotH; y++) {
        for (let x = 0; x < plotW; x++) {
          if (y % 3 === 0 && x % 4 === 0) {
            grid[y][x] = "·";
          }
        }
      }
    }

    const xCoords: number[] = [];
    const yCoords: number[] = [];

    data.forEach((d, i) => {
      const x = Math.round((i / (pts - 1)) * (plotW - 1));
      const y = Math.round(plotH - 1 - (d.value / maxVal) * (plotH - 1));
      xCoords.push(clamp(x, 0, plotW - 1));
      yCoords.push(clamp(y, 0, plotH - 1));
    });

    // 2. Plot slope lines on temporary grid to find ceiling
    const lineCeilings = Array(plotW).fill(plotH);
    for (let i = 0; i < pts - 1; i++) {
      const tempGrid: string[][] = Array.from({ length: plotH }, () => Array(plotW).fill(" "));
      drawLineOnGrid(xCoords[i], yCoords[i], xCoords[i + 1], yCoords[i + 1], tempGrid, pointChar, fillChar);

      // Track the top-most plotted point per column to mark boundary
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

    // 3. Fill area below the ceiling lines
    for (let col = 0; col < plotW; col++) {
      const ceiling = lineCeilings[col];
      for (let r = ceiling; r < plotH; r++) {
        grid[r][col] = fillChar;
      }
    }

    // 4. Overwrite edge boundary lines with slope markers
    for (let i = 0; i < pts - 1; i++) {
      drawLineOnGrid(xCoords[i], yCoords[i], xCoords[i + 1], yCoords[i + 1], grid, pointChar, "─");
    }

    // 5. Overlay points on top
    for (let i = 0; i < pts; i++) {
      const x = xCoords[i];
      const y = yCoords[i];
      if (x >= 0 && x < plotW && y >= 0 && y < plotH) {
        grid[y][x] = pointChar;
      }
    }

    // 6. Wrap inside framed borders
    const rows: string[] = [];
    rows.push("     ┌" + "─".repeat(plotW) + "┐");

    for (let y = 0; y < plotH; y++) {
      let label = "";
      if (y === 0) label = String(maxVal).padStart(4);
      else if (y === Math.floor(plotH / 2)) label = String(Math.round(maxVal / 2)).padStart(4);
      else if (y === plotH - 1) label = "0".padStart(4);
      else label = "    ";

      rows.push(`${label} │${grid[y].join("")}│`);
    }

    rows.push("     └" + "─".repeat(plotW) + "┘");

    // 7. Add aligned labels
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

  return (
    <pre className={`font-mono text-[10px] sm:text-xs leading-[1.1] select-none text-au-fg/90 whitespace-pre ${className}`}>
      {art}
    </pre>
  );
});
