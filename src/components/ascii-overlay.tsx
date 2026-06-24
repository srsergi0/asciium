import React, { createContext, useContext, useState, forwardRef } from "react";
import { createPortal } from "react-dom";

// Dialog Context
interface DialogContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
}
const DialogContext = createContext<DialogContextType | null>(null);

// ─── ASCIIDialog ──────────────────────────────────────────────
export interface ASCIIDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const ASCIIDialog = ({ open, onOpenChange, defaultOpen = false, children }: ASCIIDialogProps) => {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open! : localOpen;

  const setOpen = (val: boolean) => {
    if (!isControlled) {
      setLocalOpen(val);
    }
    if (onOpenChange) {
      onOpenChange(val);
    }
  };

  return (
    <DialogContext.Provider value={{ open: currentOpen, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
};

// ─── ASCIIDialogTrigger ───────────────────────────────────────
export interface ASCIIDialogTriggerProps {
  asChild?: boolean;
  children: React.ReactNode;
}

export const ASCIIDialogTrigger = ({ children }: ASCIIDialogTriggerProps) => {
  const context = useContext(DialogContext);
  if (!context) throw new Error("ASCIIDialogTrigger must be used within ASCIIDialog");

  const child = React.Children.only(children) as React.ReactElement<any>;

  return React.cloneElement(child, {
    onClick: (e: React.MouseEvent) => {
      context.setOpen(true);
      if (child.props.onClick) {
        child.props.onClick(e);
      }
    },
  });
};

// ─── ASCIIDialogContent ───────────────────────────────────────
export interface ASCIIDialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ASCIIDialogContent = forwardRef<HTMLDivElement, ASCIIDialogContentProps>(function ASCIIDialogContent(
  { children, className = "", ...props },
  ref
) {
  const context = useContext(DialogContext);
  if (!context) throw new Error("ASCIIDialogContent must be used within ASCIIDialog");

  if (!context.open) return null;

  const content = (
    <div className="fixed inset-0 z-150 flex items-center justify-center font-mono">
      <div
        className="absolute inset-0 bg-au-bg/85 backdrop-blur-xs cursor-pointer"
        onClick={() => context.setOpen(false)}
      />
      <div
        ref={ref}
        className={`relative max-w-lg w-full mx-4 bg-au-surface border border-solid border-au-line p-6 shadow-2xl animate-au-reveal ${className}`}
        {...props}
      >
        <div
          className="absolute -right-2 -bottom-2 w-full h-full border border-dashed border-au-line/10 bg-au-line/5 select-none overflow-hidden leading-none text-[8px] text-au-line/20 pointer-events-none p-1"
          style={{ zIndex: -1 }}
        >
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap overflow-hidden">
              {"░▒".repeat(80)}
            </div>
          ))}
        </div>
        {children}
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : null;
});

// ─── ASCIIDialogClose ─────────────────────────────────────────
export const ASCIIDialogClose = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(DialogContext);
  if (!context) throw new Error("ASCIIDialogClose must be used within ASCIIDialog");

  const child = React.Children.only(children) as React.ReactElement<any>;

  return React.cloneElement(child, {
    onClick: (e: React.MouseEvent) => {
      context.setOpen(false);
      if (child.props.onClick) {
        child.props.onClick(e);
      }
    },
  });
};

// ─── ASCIIAlertDialog ─────────────────────────────────────────
export interface ASCIIAlertDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const ASCIIAlertDialog = ASCIIDialog;
export const ASCIIAlertDialogTrigger = ASCIIDialogTrigger;
export const ASCIIAlertDialogClose = ASCIIDialogClose;

export interface ASCIIAlertDialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  onConfirm: () => void;
}

export const ASCIIAlertDialogContent = forwardRef<HTMLDivElement, ASCIIAlertDialogContentProps>(
  function ASCIIAlertDialogContent({ title, description, cancelText = "CANCEL", confirmText = "CONFIRM", onConfirm, className = "", ...props }, ref) {
    return (
      <ASCIIDialogContent ref={ref} className={`max-w-md ${className}`} {...props}>
        <div className="space-y-4">
          <div className="border-b border-dashed border-au-line/15 pb-2 mb-2 font-bold text-sm text-au-line uppercase tracking-wider">
            [ ! ] ALERT CONFIRMATION
          </div>
          <h4 className="text-base font-bold text-au-fg">{title}</h4>
          {description && <p className="text-xs text-au-muted leading-relaxed">{description}</p>}
          <div className="flex justify-end gap-3 pt-4 border-t border-dashed border-au-line/15">
            <ASCIIDialogClose>
              <button className="font-mono text-xs px-3 py-1.5 border border-dashed border-au-line/35 hover:border-au-line text-au-fg cursor-pointer select-none focus:outline-none">
                [ {cancelText} ]
              </button>
            </ASCIIDialogClose>
            <button
              onClick={() => {
                onConfirm();
              }}
              className="font-mono text-xs px-3 py-1.5 border border-solid border-au-line bg-au-fg text-au-bg hover:bg-au-accent cursor-pointer select-none focus:outline-none"
            >
              [ {confirmText} ]
            </button>
          </div>
        </div>
      </ASCIIDialogContent>
    );
  }
);

// Sheet Context
interface SheetContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
}
const SheetContext = createContext<SheetContextType | null>(null);

// ─── ASCIISheet ───────────────────────────────────────────────
export interface ASCIISheetProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const ASCIISheet = ({ open, onOpenChange, defaultOpen = false, children }: ASCIISheetProps) => {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open! : localOpen;

  const setOpen = (val: boolean) => {
    if (!isControlled) {
      setLocalOpen(val);
    }
    if (onOpenChange) {
      onOpenChange(val);
    }
  };

  return (
    <SheetContext.Provider value={{ open: currentOpen, setOpen }}>
      {children}
    </SheetContext.Provider>
  );
};

// ─── ASCIISheetTrigger ────────────────────────────────────────
export const ASCIISheetTrigger = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(SheetContext);
  if (!context) throw new Error("ASCIISheetTrigger must be used within ASCIISheet");

  const child = React.Children.only(children) as React.ReactElement<any>;

  return React.cloneElement(child, {
    onClick: (e: React.MouseEvent) => {
      context.setOpen(true);
      if (child.props.onClick) {
        child.props.onClick(e);
      }
    },
  });
};

// ─── ASCIISheetContent ────────────────────────────────────────
export interface ASCIISheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "left" | "right";
  children: React.ReactNode;
}

export const ASCIISheetContent = forwardRef<HTMLDivElement, ASCIISheetContentProps>(function ASCIISheetContent(
  { side = "right", children, className = "", ...props },
  ref
) {
  const context = useContext(SheetContext);
  if (!context) throw new Error("ASCIISheetContent must be used within ASCIISheet");

  if (!context.open) return null;

  const sideClasses = {
    left: "left-0 border-r border-solid h-full max-w-sm w-full",
    right: "right-0 border-l border-solid h-full max-w-sm w-full",
  }[side];

  const animateClass = "animate-au-reveal";

  const content = (
    <div className="fixed inset-0 z-150 font-mono">
      <div
        className="absolute inset-0 bg-au-bg/75 backdrop-blur-xs cursor-pointer"
        onClick={() => context.setOpen(false)}
      />
      <div
        ref={ref}
        className={`absolute top-0 bottom-0 bg-au-surface border-au-line p-6 shadow-2xl flex flex-col ${sideClasses} ${animateClass} ${className}`}
        {...props}
      >
        <div className="flex justify-end mb-4">
          <button
            onClick={() => context.setOpen(false)}
            className="text-xs text-au-muted hover:text-au-fg font-bold cursor-pointer select-none border border-transparent hover:border-dashed hover:border-au-line/20 px-2 py-0.5 focus:outline-none"
          >
            [ CLOSE ]
          </button>
        </div>
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(content, document.body) : null;
});
