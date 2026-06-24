import React, { memo } from "react";

// ─── ASCIIProgress ────────────────────────────────────────────
interface ASCIIProgressProps {
  value: number;
  max?: number;
  length?: number;
  showLabel?: boolean;
  label?: string;
  filledChar?: string;
  emptyChar?: string;
  className?: string;
}

export const ASCIIProgress = memo(function ASCIIProgress({
  value,
  max = 100,
  length = 20,
  showLabel = true,
  label,
  filledChar = "█",
  emptyChar = "░",
  className = "",
}: ASCIIProgressProps) {
  const percent = Math.round((value / max) * 100);
  const filledCount = Math.round((percent / 100) * length);
  const emptyCount = length - filledCount;
  const bar = filledChar.repeat(filledCount) + emptyChar.repeat(emptyCount);

  return (
    <div className={`font-mono text-sm flex items-center gap-3 ${className}`}>
      {label && (
        <span className="text-au-muted min-w-[140px]">{label}</span>
      )}
      <span className="text-au-line/70">{bar}</span>
      {showLabel && (
        <span className="text-au-muted text-xs">{percent}%</span>
      )}
    </div>
  );
});

// ─── ASCIIProgressGroup ───────────────────────────────────────
interface ProgressItem {
  label: string;
  value: number;
  max?: number;
}

interface ASCIIProgressGroupProps {
  items: ProgressItem[];
  length?: number;
  className?: string;
}

export const ASCIIProgressGroup = memo(function ASCIIProgressGroup({
  items,
  length = 20,
  className = "",
}: ASCIIProgressGroupProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <ASCIIProgress
          key={item.label}
          value={item.value}
          max={item.max ?? 100}
          length={length}
          label={item.label}
        />
      ))}
    </div>
  );
});

// ─── ASCIIBarChart ────────────────────────────────────────────
interface ASCIIBarChartProps {
  items: ProgressItem[];
  maxBarWidth?: number;
  className?: string;
}

export const ASCIIBarChart = memo(function ASCIIBarChart({
  items,
  maxBarWidth = 30,
  className = "",
}: ASCIIBarChartProps) {
  const maxVal = Math.max(...items.map((i) => i.max ?? 100));

  return (
    <div className={`font-mono text-sm space-y-1 ${className}`}>
      {items.map((item) => {
        const pct = item.value / maxVal;
        const barLen = Math.round(pct * maxBarWidth);
        const bar = "█".repeat(barLen) + "░".repeat(maxBarWidth - barLen);
        return (
          <div key={item.label} className="flex items-center gap-2">
            <span className="text-au-muted min-w-[120px] text-right">
              {item.label}
            </span>
            <span className="text-au-line/70">{bar}</span>
            <span className="text-au-muted/60 text-xs w-8">
              {item.value}%
            </span>
          </div>
        );
      })}
    </div>
  );
});

// ─── ASCIIStatBox ─────────────────────────────────────────────
interface ASCIIStatBoxProps {
  stats: { label: string; value: string | number }[];
  className?: string;
}

export const ASCIIStatBox = memo(function ASCIIStatBox({
  stats,
  className = "",
}: ASCIIStatBoxProps) {
  return (
    <div
      className={`au-box p-4 font-mono ${className}`}
      style={{ contain: "layout style paint" }}
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`flex justify-between text-sm ${
            i < stats.length - 1 ? "border-b border-au-line/10 py-2" : "pt-2"
          }`}
        >
          <span className="text-au-muted uppercase tracking-wider text-xs">
            {stat.label}
          </span>
          <span className="text-au-fg font-bold">{stat.value}</span>
        </div>
      ))}
    </div>
  );
});
