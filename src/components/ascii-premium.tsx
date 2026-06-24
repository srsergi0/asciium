import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import { ASCIICursor } from "./ascii-core";

// ─── Research Logs ────────────────────────────────────────────
interface ResearchLog {
  date: string;
  title: string;
}

interface ASCIIResearchLogsProps {
  logs: ResearchLog[];
  className?: string;
}

export const ASCIIResearchLogs = memo(function ASCIIResearchLogs({
  logs,
  className = "",
}: ASCIIResearchLogsProps) {
  return (
    <div className={`font-mono text-sm space-y-3 ${className}`}>
      <div className="text-au-muted uppercase tracking-widest text-xs mb-3">
        // Research Logs
      </div>
      {logs.map((log, i) => (
        <div
          key={i}
          className="flex gap-4 border-l border-dashed border-au-line/20 pl-3 py-1 hover:border-au-line/50 transition-colors"
        >
          <span className="text-au-line/40 whitespace-nowrap">[{log.date}]</span>
          <span className="text-au-muted">{log.title}</span>
        </div>
      ))}
    </div>
  );
});

// ─── Case Study ───────────────────────────────────────────────
interface CaseStudyStep {
  phase: string;
  content: string;
}

interface ASCIICaseStudyProps {
  title: string;
  steps: CaseStudyStep[];
  className?: string;
}

export const ASCIICaseStudy = memo(function ASCIICaseStudy({
  title,
  steps,
  className = "",
}: ASCIICaseStudyProps) {
  return (
    <div className={`au-box p-5 font-mono ${className}`}>
      <div className="text-au-number-label mb-4 uppercase tracking-widest text-xs">
        // Case Study: {title}
      </div>
      <div className="space-y-4">
        {steps.map((step, i) => (
          <div key={i} className="grid grid-cols-[80px_1fr] gap-4">
            <span className="text-au-line/40 text-xs uppercase pt-0.5">
              {String(i + 1).padStart(2, "0")}. {step.phase}
            </span>
            <p className="text-au-muted text-sm leading-relaxed">{step.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
});

// ─── Live Metrics ─────────────────────────────────────────────
interface Metric {
  label: string;
  value: string;
}

interface ASCIILiveMetricsProps {
  metrics: Metric[];
  className?: string;
}

export const ASCIILiveMetrics = memo(function ASCIILiveMetrics({
  metrics,
  className = "",
}: ASCIILiveMetricsProps) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 ${className}`}>
      {metrics.map((metric, i) => (
        <div
          key={i}
          className="au-box p-4 text-center hover:border-au-line/40 transition-colors"
          style={{ contain: "layout style paint" }}
        >
          <div className="text-2xl md:text-3xl font-mono font-bold text-au-fg mb-1">
            {metric.value}
          </div>
          <div className="text-[10px] uppercase tracking-widest text-au-muted">
            {metric.label}
          </div>
        </div>
      ))}
    </div>
  );
});

// ─── Contact Terminal ─────────────────────────────────────────
interface ASCIIContactTerminalProps {
  headline: string;
  subheadline?: string;
  className?: string;
}

export const ASCIIContactTerminal = memo(function ASCIIContactTerminal({
  headline,
  subheadline,
  className = "",
}: ASCIIContactTerminalProps) {
  const [text, setText] = useState("");
  const target = useMemo(() => `${headline}${subheadline ? ` ${subheadline}` : ""}`, [headline, subheadline]);
  const idxRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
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

  return (
    <div
      className={`au-terminal p-5 md:p-6 font-mono min-h-[160px] ${className}`}
      style={{ contain: "layout style paint" }}
    >
      <div className="flex items-start gap-2 text-sm md:text-base leading-relaxed">
        <span className="text-au-line/40">&gt;</span>
        <span className="text-au-fg">{text}</span>
        <ASCIICursor variant="block" className="text-au-fg" />
      </div>
    </div>
  );
});
