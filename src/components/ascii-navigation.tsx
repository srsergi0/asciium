import React, { createContext, useContext, useState, useEffect, useRef, forwardRef, memo } from "react";

// ─── ASCIIBreadcrumb ──────────────────────────────────────────
export interface ASCIIBreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const ASCIIBreadcrumb = forwardRef<HTMLElement, ASCIIBreadcrumbProps>(function ASCIIBreadcrumb(
  { children, className = "", ...props },
  ref
) {
  return (
    <nav ref={ref} aria-label="breadcrumb" className={`font-mono text-sm ${className}`} {...props}>
      <ol className="flex flex-wrap items-center gap-1.5 text-au-muted">{children}</ol>
    </nav>
  );
});

// ─── ASCIIBreadcrumbItem ──────────────────────────────────────
export interface ASCIIBreadcrumbItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  children: React.ReactNode;
  active?: boolean;
}

export const ASCIIBreadcrumbItem = forwardRef<HTMLLIElement, ASCIIBreadcrumbItemProps>(function ASCIIBreadcrumbItem(
  { children, active = false, className = "", ...props },
  ref
) {
  return (
    <li
      ref={ref}
      className={`inline-flex items-center gap-1.5 ${active ? "text-au-fg font-bold" : "hover:text-au-fg transition-colors"} ${className}`}
      {...props}
    >
      {children}
    </li>
  );
});

// ─── ASCIIBreadcrumbSeparator ─────────────────────────────────
export const ASCIIBreadcrumbSeparator = memo(function ASCIIBreadcrumbSeparator({
  children = ">",
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <li role="presentation" aria-hidden="true" className={`text-au-line/30 text-xs select-none ${className}`}>
      {children}
    </li>
  );
});

// Select Context
interface SelectContextType {
  value?: string;
  onValueChange: (val: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerLabel: string;
  setTriggerLabel: (label: string) => void;
}
const SelectContext = createContext<SelectContextType | null>(null);

// ─── ASCIISelect ──────────────────────────────────────────────
export interface ASCIISelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export const ASCIISelect = ({ value, defaultValue, onValueChange, children }: ASCIISelectProps) => {
  const [localVal, setLocalVal] = useState(defaultValue || "");
  const [open, setOpen] = useState(false);
  const [triggerLabel, setTriggerLabel] = useState("");
  const isControlled = value !== undefined;
  const currentVal = isControlled ? value! : localVal;

  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleValueChange = (val: string) => {
    if (!isControlled) {
      setLocalVal(val);
    }
    if (onValueChange) {
      onValueChange(val);
    }
    setOpen(false);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <SelectContext.Provider value={{ value: currentVal, onValueChange: handleValueChange, open, setOpen, triggerLabel, setTriggerLabel }}>
      <div ref={containerRef} className="relative font-mono text-sm inline-block w-full max-w-[220px]">
        {children}
      </div>
    </SelectContext.Provider>
  );
};

// ─── ASCIISelectTrigger ───────────────────────────────────────
export interface ASCIISelectTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  placeholder?: string;
}

export const ASCIISelectTrigger = forwardRef<HTMLButtonElement, ASCIISelectTriggerProps>(
  function ASCIISelectTrigger({ className = "", placeholder = "Select option...", ...props }, ref) {
    const context = useContext(SelectContext);
    if (!context) throw new Error("ASCIISelectTrigger must be used within ASCIISelect");

    return (
      <button
        ref={ref}
        type="button"
        onClick={() => context.setOpen(!context.open)}
        className={`w-full text-left flex items-center justify-between border border-dashed border-au-line/30 focus:border-au-line px-3 py-1.5 hover:bg-au-line/5 select-none cursor-pointer focus:outline-none ${className}`}
        {...props}
      >
        <span className={context.triggerLabel ? "text-au-fg" : "text-au-muted/50"}>
          {context.triggerLabel || placeholder}
        </span>
        <span className="text-au-muted text-xs ml-2 select-none">
          {context.open ? "▲" : "▼"}
        </span>
      </button>
    );
  }
);

// ─── ASCIISelectContent ───────────────────────────────────────
export const ASCIISelectContent = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const context = useContext(SelectContext);
  if (!context) throw new Error("ASCIISelectContent must be used within ASCIISelect");

  return (
    <div
      className={`absolute left-0 right-0 mt-1 z-130 bg-au-surface border border-solid border-au-line p-1 shadow-xl max-h-60 overflow-auto animate-au-reveal ${className}`}
      style={{ display: context.open ? "block" : "none" }}
    >
      {children}
    </div>
  );
};

// ─── ASCIISelectItem ──────────────────────────────────────────
export interface ASCIISelectItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  children: string;
}

export const ASCIISelectItem = forwardRef<HTMLDivElement, ASCIISelectItemProps>(function ASCIISelectItem(
  { value, children, className = "", ...props },
  ref
) {
  const context = useContext(SelectContext);
  if (!context) throw new Error("ASCIISelectItem must be used within ASCIISelect");

  const isSelected = context.value === value;

  useEffect(() => {
    if (isSelected) {
      context.setTriggerLabel(children);
    }
  }, [isSelected, children]);

  return (
    <div
      ref={ref}
      role="option"
      aria-selected={isSelected}
      onClick={() => context.onValueChange(value)}
      className={`px-3 py-1 text-xs transition-colors cursor-pointer select-none ${
        isSelected
          ? "bg-au-fg text-au-bg font-bold"
          : "text-au-muted hover:text-au-fg hover:bg-au-line/5"
      } ${className}`}
      {...props}
    >
      {isSelected ? `> ${children}` : `  ${children}`}
    </div>
  );
});

// ─── ASCIISlider ──────────────────────────────────────────────
export interface ASCIISliderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  length?: number;
  onChange?: (val: number) => void;
}

export const ASCIISlider = forwardRef<HTMLDivElement, ASCIISliderProps>(function ASCIISlider(
  { value, defaultValue = 0, min = 0, max = 100, step = 1, length = 15, onChange, className = "", ...props },
  ref
) {
  const [localVal, setLocalVal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const currentVal = isControlled ? value! : localVal;

  const barRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLSpanElement | null>(null);

  const calculateNewValue = (clientX: number) => {
    if (!trackRef.current) return currentVal;
    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width === 0) return currentVal;
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const rawVal = min + pct * (max - min);
    const steppedVal = Math.round(rawVal / step) * step;
    return Math.max(min, Math.min(max, steppedVal));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const newVal = calculateNewValue(e.clientX);
    updateValue(newVal);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      const newVal = calculateNewValue(e.clientX);
      updateValue(newVal);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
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

  const updateValue = (newVal: number) => {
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
    if (i === handleIndex) return "[●]";
    return "─";
  }).join("");

  return (
    <div
      ref={(node) => {
        barRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      tabIndex={0}
      role="slider"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(clampedVal)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`font-mono text-sm inline-flex items-center gap-3 select-none cursor-pointer touch-none outline-none focus-visible:outline-dashed focus-visible:outline-1 focus-visible:outline-au-line/50 focus-visible:outline-offset-2 ${className}`}
      {...props}
    >
      <span
        ref={trackRef}
        className="text-au-line/60 font-bold hover:text-au-accent transition-colors font-mono tracking-tighter flex-none w-fit inline-block"
      >
        {sliderBar}
      </span>
      <span className="text-xs text-au-muted min-w-[36px]">
        {Math.round(clampedVal)}%
      </span>
    </div>
  );
});
