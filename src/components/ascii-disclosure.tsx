import React, { createContext, useContext, useState, forwardRef } from "react";

// Context for Accordion
interface AccordionContextType {
  value?: string | string[];
  onValueChange: (val: string) => void;
  type: "single" | "multiple";
}
const AccordionContext = createContext<AccordionContextType | null>(null);

// ─── ASCIIAccordion ───────────────────────────────────────────
export interface ASCIIAccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: any) => void;
  children: React.ReactNode;
}

export const ASCIIAccordion = forwardRef<HTMLDivElement, ASCIIAccordionProps>(function ASCIIAccordion(
  { type = "single", defaultValue, value, onValueChange, children, className = "", ...props },
  ref
) {
  const [localVal, setLocalVal] = useState<string | string[]>(
    defaultValue || (type === "single" ? "" : [])
  );
  const isControlled = value !== undefined;
  const currentVal = isControlled ? value! : localVal;

  const handleValueChange = (itemVal: string) => {
    let nextVal: string | string[];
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

  return (
    <AccordionContext.Provider value={{ value: currentVal, onValueChange: handleValueChange, type }}>
      <div ref={ref} className={`space-y-2 border border-dashed border-au-line/20 p-2 ${className}`} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
});

// Accordion Item Context
const AccordionItemContext = createContext<string | null>(null);

// ─── ASCIIAccordionItem ───────────────────────────────────────
export interface ASCIIAccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  children: React.ReactNode;
}

export const ASCIIAccordionItem = forwardRef<HTMLDivElement, ASCIIAccordionItemProps>(function ASCIIAccordionItem(
  { value, children, className = "", ...props },
  ref
) {
  return (
    <AccordionItemContext.Provider value={value}>
      <div
        ref={ref}
        className={`border-b border-dashed border-au-line/10 last:border-b-0 pb-2 last:pb-0 ${className}`}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
});

// ─── ASCIIAccordionTrigger ────────────────────────────────────
export interface ASCIIAccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ASCIIAccordionTrigger = forwardRef<HTMLButtonElement, ASCIIAccordionTriggerProps>(function ASCIIAccordionTrigger(
  { children, className = "", ...props },
  ref
) {
  const context = useContext(AccordionContext);
  const itemValue = useContext(AccordionItemContext);
  if (!context || !itemValue) {
    throw new Error("ASCIIAccordionTrigger must be used within ASCIIAccordionItem");
  }

  const isOpen = context.type === "single"
    ? context.value === itemValue
    : Array.isArray(context.value) && context.value.includes(itemValue);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => context.onValueChange(itemValue)}
      className={`font-mono text-sm flex items-center justify-between w-full py-2 hover:text-au-accent select-none cursor-pointer focus:outline-none ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span className="text-au-muted text-xs font-bold">
        {isOpen ? "[-] " : "[+] "}
      </span>
    </button>
  );
});

// ─── ASCIIAccordionContent ────────────────────────────────────
export interface ASCIIAccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ASCIIAccordionContent = forwardRef<HTMLDivElement, ASCIIAccordionContentProps>(function ASCIIAccordionContent(
  { children, className = "", ...props },
  ref
) {
  const context = useContext(AccordionContext);
  const itemValue = useContext(AccordionItemContext);
  if (!context || !itemValue) {
    throw new Error("ASCIIAccordionContent must be used within ASCIIAccordionItem");
  }

  const isOpen = context.type === "single"
    ? context.value === itemValue
    : Array.isArray(context.value) && context.value.includes(itemValue);

  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      className={`font-mono text-xs text-au-muted/80 pl-2 pr-2 pb-2 leading-relaxed animate-au-reveal ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

// Context for Collapsible
interface CollapsibleContextType {
  open: boolean;
  onOpenChange: () => void;
}
const CollapsibleContext = createContext<CollapsibleContextType | null>(null);

// ─── ASCIICollapsible ─────────────────────────────────────────
export interface ASCIICollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}

export const ASCIICollapsible = forwardRef<HTMLDivElement, ASCIICollapsibleProps>(function ASCIICollapsible(
  { defaultOpen = false, open, onOpenChange, children, className = "", ...props },
  ref
) {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open! : localOpen;

  const toggle = () => {
    if (!isControlled) {
      setLocalOpen(!currentOpen);
    }
    if (onOpenChange) {
      onOpenChange(!currentOpen);
    }
  };

  return (
    <CollapsibleContext.Provider value={{ open: currentOpen, onOpenChange: toggle }}>
      <div ref={ref} className={`${className}`} {...props}>
        {children}
      </div>
    </CollapsibleContext.Provider>
  );
});

// ─── ASCIICollapsibleTrigger ──────────────────────────────────
export interface ASCIICollapsibleTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ASCIICollapsibleTrigger = forwardRef<HTMLButtonElement, ASCIICollapsibleTriggerProps>(function ASCIICollapsibleTrigger(
  { children, className = "", ...props },
  ref
) {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("ASCIICollapsibleTrigger must be used within ASCIICollapsible");
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={context.onOpenChange}
      className={`font-mono text-sm flex items-center justify-between w-full py-1 hover:text-au-accent select-none cursor-pointer focus:outline-none ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span className="text-au-muted text-xs font-bold">
        {context.open ? "▲" : "▼"}
      </span>
    </button>
  );
});

// ─── ASCIICollapsibleContent ──────────────────────────────────
export interface ASCIICollapsibleContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ASCIICollapsibleContent = forwardRef<HTMLDivElement, ASCIICollapsibleContentProps>(function ASCIICollapsibleContent(
  { children, className = "", ...props },
  ref
) {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("ASCIICollapsibleContent must be used within ASCIICollapsible");
  }

  if (!context.open) return null;

  return (
    <div
      ref={ref}
      className={`font-mono text-xs text-au-muted/80 py-1.5 leading-relaxed animate-au-reveal ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});
