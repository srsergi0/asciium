import React, { createContext, useContext, useState, forwardRef } from "react";

interface TabsContextType {
  activeValue: string;
  setActiveValue: (value: string) => void;
}

const TabsContext = createContext<TabsContextType | null>(null);

// ─── ASCIITabs ────────────────────────────────────────────────
export interface ASCIITabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

export const ASCIITabs = forwardRef<HTMLDivElement, ASCIITabsProps>(function ASCIITabs(
  { defaultValue, value, onValueChange, children, className = "", ...props },
  ref
) {
  const [localValue, setLocalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : localValue;

  const setActiveValue = (val: string) => {
    if (!isControlled) {
      setLocalValue(val);
    }
    if (onValueChange) {
      onValueChange(val);
    }
  };

  return (
    <TabsContext.Provider value={{ activeValue, setActiveValue }}>
      <div ref={ref} className={`w-full ${className}`} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
});

// ─── ASCIITabsList ────────────────────────────────────────────
export interface ASCIITabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ASCIITabsList = forwardRef<HTMLDivElement, ASCIITabsListProps>(function ASCIITabsList(
  { children, className = "", ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={`flex items-end border-b border-dashed border-au-line/20 pb-0.5 mb-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

// ─── ASCIITabsTrigger ─────────────────────────────────────────
export interface ASCIITabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  children: React.ReactNode;
}

export const ASCIITabsTrigger = forwardRef<HTMLButtonElement, ASCIITabsTriggerProps>(function ASCIITabsTrigger(
  { value, children, className = "", ...props },
  ref
) {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("ASCIITabsTrigger must be used within ASCIITabs");
  }

  const isActive = context.activeValue === value;

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => context.setActiveValue(value)}
      className={`font-mono text-sm px-4 py-1.5 transition-all select-none cursor-pointer focus:outline-none -mb-[1px] ${
        isActive
          ? "border-t border-x border-dashed border-au-line text-au-fg bg-au-bg relative z-10 font-bold"
          : "text-au-muted hover:text-au-fg border-t border-x border-transparent hover:border-au-line/20"
      } ${className}`}
      {...props}
    >
      {isActive && <span className="text-au-accent/70 mr-1">&gt;</span>}
      {children}
    </button>
  );
});

// ─── ASCIITabsContent ─────────────────────────────────────────
export interface ASCIITabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  children: React.ReactNode;
}

export const ASCIITabsContent = forwardRef<HTMLDivElement, ASCIITabsContentProps>(function ASCIITabsContent(
  { value, children, className = "", ...props },
  ref
) {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("ASCIITabsContent must be used within ASCIITabs");
  }

  const isActive = context.activeValue === value;

  if (!isActive) return null;

  return (
    <div
      ref={ref}
      role="tabpanel"
      className={`w-full focus:outline-none animate-au-reveal ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});
