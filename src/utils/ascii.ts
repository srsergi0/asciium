// ─── ASCII Art Generator Helpers ─────────────────────────

/**
 * Generates an ASCII progress bar
 * @param percent - Value from 0 to 100
 * @param length - Number of character slots
 * @param filled - Character for filled slots (default: █)
 * @param empty - Character for empty slots (default: ░)
 * @returns Formatted progress bar string
 */
export function asciiProgress(
  percent: number,
  length: number = 20,
  filled: string = "█",
  empty: string = "░"
): string {
  const clamped = Math.max(0, Math.min(100, percent));
  const filledCount = Math.round((clamped / 100) * length);
  const emptyCount = length - filledCount;
  return filled.repeat(filledCount) + empty.repeat(emptyCount);
}

/**
 * Generates a line number prefix
 */
export function lineNum(n: number, pad: number = 2): string {
  return String(n).padStart(pad, "0");
}

/**
 * Creates a horizontal ASCII line
 */
export function asciiLine(
  width: number,
  char: string = "─"
): string {
  return char.repeat(width);
}

/**
 * Creates a box with ASCII borders
 */
export function asciiBox(
  content: string[],
  width: number = 40
): string {
  const top = "┌" + "─".repeat(width - 2) + "┐";
  const bottom = "└" + "─".repeat(width - 2) + "┘";
  const lines = content.map((line) => {
    const padded = line.padEnd(width - 4);
    return "│ " + padded + " │";
  });
  return [top, ...lines, bottom].join("\n");
}

/**
 * Truncates text with ellipsis
 */
export function truncate(str: string, max: number): string {
  if (str.length <= max) return str;
  return str.slice(0, max - 1) + "…";
}

/**
 * Pads text to center within a width
 */
export function centerText(text: string, width: number): string {
  const padding = Math.max(0, width - text.length);
  const left = Math.floor(padding / 2);
  const right = padding - left;
  return " ".repeat(left) + text + " ".repeat(right);
}

/**
 * Generates ASCII arrow
 */
export function arrow(direction: "right" | "left" | "up" | "down" = "right"): string {
  const arrows: Record<string, string> = {
    right: "→",
    left: "←",
    up: "↑",
    down: "↓",
  };
  return arrows[direction];
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
