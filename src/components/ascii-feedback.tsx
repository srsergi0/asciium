import React, { createContext, useContext, useState, useEffect, memo, forwardRef } from "react";

// ─── ASCIIAlert ───────────────────────────────────────────────
export interface ASCIIAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "info" | "warning" | "error" | "success";
}

const alertPrefixes = {
  default: "",
  info: "[i] ",
  warning: "[!] ",
  error: "[X] ",
  success: "[✓] ",
};

export const ASCIIAlert = forwardRef<HTMLDivElement, ASCIIAlertProps>(function ASCIIAlert(
  { variant = "default", children, className = "", ...props },
  ref
) {
  const borderStyles = {
    default: "border-au-line/35 text-au-fg bg-au-surface/40",
    info: "border-au-line/50 text-au-fg bg-au-surface/40",
    warning: "border-au-line/70 text-au-fg bg-au-surface/45 hover:shadow-[0_0_8px_rgba(175,175,175,0.15)]",
    error: "border-au-line text-au-fg bg-au-surface/50 hover:shadow-[0_0_8px_rgba(175,175,175,0.25)]",
    success: "border-au-line/60 text-au-fg bg-au-surface/40",
  }[variant];

  return (
    <div
      ref={ref}
      role="alert"
      className={`font-mono text-sm border border-dashed p-4 relative ${borderStyles} ${className}`}
      {...props}
    >
      <div className="flex gap-2">
        {alertPrefixes[variant] && (
          <span className="font-bold select-none text-au-line">{alertPrefixes[variant]}</span>
        )}
        <div className="flex-1 space-y-1">{children}</div>
      </div>
    </div>
  );
});

export const ASCIIAlertTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className = "", ...props }, ref) => (
    <h5 ref={ref} className={`font-bold leading-none tracking-tight ${className}`} {...props} />
  )
);
ASCIIAlertTitle.displayName = "ASCIIAlertTitle";

export const ASCIIAlertDescription = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => (
    <div ref={ref} className={`text-xs text-au-muted leading-relaxed ${className}`} {...props} />
  )
);
ASCIIAlertDescription.displayName = "ASCIIAlertDescription";

// ─── ASCIISkeleton ────────────────────────────────────────────
export interface ASCIISkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  char?: string;
  length?: number;
}

export const ASCIISkeleton = memo(function ASCIISkeleton({
  char = "▒",
  length = 40,
  className = "",
  children,
  ...props
}: ASCIISkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-au-line/5 border border-dashed border-au-line/10 font-mono text-xs select-none p-2 text-au-muted/20 overflow-hidden leading-none ${className}`}
      {...props}
    >
      {children || char.repeat(length)}
    </div>
  );
});

// ─── ASCIISpinner ─────────────────────────────────────────────
export interface ASCIISpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  speedMs?: number;
}

const spinnerFrames = ["[-]", "[\\ ]", "[|]", "[/]"];

export const ASCIISpinner = memo(function ASCIISpinner({
  speedMs = 120,
  className = "",
  ...props
}: ASCIISpinnerProps) {
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % spinnerFrames.length);
    }, speedMs);
    return () => clearInterval(timer);
  }, [speedMs]);

  return (
    <span className={`font-mono text-sm font-bold text-au-line select-none ${className}`} {...props}>
      {spinnerFrames[frameIdx]}
    </span>
  );
});

// ─── Toast / Sonner ───────────────────────────────────────────
export interface Toast {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "info" | "warning" | "error" | "success";
  duration?: number;
}

interface ToastContextType {
  toast: (opts: Omit<Toast, "id">) => void;
  toasts: Toast[];
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
};

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = React.useCallback(
    ({ title, description, variant = "default", duration = 4000 }: Omit<Toast, "id">) => {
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

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast, toasts, dismiss }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[200] max-w-sm w-full space-y-3 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto animate-au-reveal">
            <ASCIIAlert variant={t.variant} className="border-solid! bg-au-bg!">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  {t.title && <ASCIIAlertTitle>{t.title}</ASCIIAlertTitle>}
                  {t.description && <ASCIIAlertDescription>{t.description}</ASCIIAlertDescription>}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  className="text-xs text-au-muted hover:text-au-fg font-bold cursor-pointer select-none ml-2 border border-transparent hover:border-dashed hover:border-au-line/20 px-1 focus:outline-none"
                >
                  [x]
                </button>
              </div>
            </ASCIIAlert>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
