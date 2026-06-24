import React, { memo, forwardRef } from "react";

// ─── ASCIIButton ──────────────────────────────────────────────
export interface ASCIIButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "double" | "dashed" | "dots" | "rev" | "default" | "ghost";
  glow?: boolean;
  size?: "sm" | "md" | "lg";
}

export const ASCIIButton = forwardRef<HTMLButtonElement, ASCIIButtonProps>(function ASCIIButton(
  { children, variant = "default", glow = false, size = "md", className = "", ...props },
  ref
) {
  let baseStyle = "font-mono relative inline-flex items-center justify-center transition-all focus:outline-none select-none cursor-pointer ";
  
  if (props.disabled) {
    baseStyle += "opacity-40 cursor-not-allowed ";
  } else {
    if (glow) {
      baseStyle += "hover:shadow-[0_0_8px_rgba(175,175,175,0.4)] ";
    }
  }

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-4 py-1.5",
    lg: "text-base px-6 py-2.5",
  }[size];

  if (variant === "default") {
    return (
      <button
        ref={ref}
        className={`${baseStyle} ${sizeClasses} text-au-fg hover:text-au-accent active:translate-y-[1px] ${className}`}
        {...props}
      >
        <span className="text-au-line/40 mr-1.5 font-bold">[</span>
        <span className="relative z-10">{children}</span>
        <span className="text-au-line/40 ml-1.5 font-bold">]</span>
      </button>
    );
  }

  if (variant === "rev") {
    return (
      <button
        ref={ref}
        className={`${baseStyle} ${sizeClasses} border border-au-line text-au-fg hover:bg-au-fg hover:text-au-bg active:translate-y-[1px] ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (variant === "ghost") {
    return (
      <button
        ref={ref}
        className={`${baseStyle} ${sizeClasses} text-au-muted hover:text-au-fg hover:bg-au-line/5 active:translate-y-[1px] ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }

  const borderStyles = {
    solid: "border border-solid border-au-line/40 hover:border-au-line",
    double: "border-2 border-double border-au-line/50 hover:border-au-line",
    dashed: "border border-dashed border-au-line/40 hover:border-au-line",
    dots: "border border-dotted border-au-line/40 hover:border-au-line",
  }[variant];

  return (
    <button
      ref={ref}
      className={`${baseStyle} ${sizeClasses} ${borderStyles} text-au-fg hover:bg-au-line/5 active:translate-y-[1px] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

// ─── ASCIIButtonGroup ─────────────────────────────────────────
export const ASCIIButtonGroup = memo(function ASCIIButtonGroup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center -space-x-px ${className}`}>
      {children}
    </div>
  );
});

// ─── ASCIIInput ───────────────────────────────────────────────
export interface ASCIIInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prefixLabel?: string;
  glow?: boolean;
  variant?: "default" | "solid" | "dashed" | "dots";
}

export const ASCIIInput = forwardRef<HTMLInputElement, ASCIIInputProps>(function ASCIIInput(
  { prefixLabel, glow = false, variant = "default", className = "", ...props },
  ref
) {
  const borderStyles = {
    default: "border-b border-dashed border-au-line/30 focus-within:border-au-line",
    solid: "border border-solid border-au-line/30 focus-within:border-au-line",
    dashed: "border border-dashed border-au-line/30 focus-within:border-au-line",
    dots: "border border-dotted border-au-line/30 focus-within:border-au-line",
  }[variant];

  return (
    <div
      className={`font-mono text-sm inline-flex items-center w-full px-2 py-1.5 transition-all ${borderStyles} ${
        glow ? "focus-within:shadow-[0_0_8px_rgba(175,175,175,0.2)]" : ""
      } ${className}`}
    >
      {prefixLabel && (
        <span className="text-au-muted mr-2 select-none">{prefixLabel}</span>
      )}
      <input
        ref={ref}
        className="bg-transparent text-au-fg placeholder:text-au-muted/40 outline-none w-full"
        {...props}
      />
    </div>
  );
});

// ─── ASCIITextarea ────────────────────────────────────────────
export interface ASCIITextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  prefixLabel?: string;
  glow?: boolean;
  variant?: "default" | "solid" | "dashed" | "dots";
}

export const ASCIITextarea = forwardRef<HTMLTextAreaElement, ASCIITextareaProps>(function ASCIITextarea(
  { prefixLabel, glow = false, variant = "default", className = "", ...props },
  ref
) {
  const borderStyles = {
    default: "border border-dashed border-au-line/30 focus-within:border-au-line",
    solid: "border border-solid border-au-line/30 focus-within:border-au-line",
    dashed: "border border-dashed border-au-line/30 focus-within:border-au-line",
    dots: "border border-dotted border-au-line/30 focus-within:border-au-line",
  }[variant];

  return (
    <div
      className={`font-mono text-sm flex flex-col w-full p-2 transition-all ${borderStyles} ${
        glow ? "focus-within:shadow-[0_0_8px_rgba(175,175,175,0.2)]" : ""
      } ${className}`}
    >
      {prefixLabel && (
        <span className="text-au-muted mb-1 text-xs select-none">{prefixLabel}</span>
      )}
      <textarea
        ref={ref}
        className="bg-transparent text-au-fg placeholder:text-au-muted/40 outline-none w-full min-h-[80px] resize-y"
        {...props}
      />
    </div>
  );
});

// ─── ASCIIInputGroup ──────────────────────────────────────────
export const ASCIIInputGroup = memo(function ASCIIInputGroup({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-stretch -space-x-px w-full ${className}`}>
      {children}
    </div>
  );
});

// ─── ASCIICheckbox ────────────────────────────────────────────
export interface ASCIICheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  checkedChar?: "x" | "■" | "X";
}

export const ASCIICheckbox = forwardRef<HTMLInputElement, ASCIICheckboxProps>(function ASCIICheckbox(
  { label, checkedChar = "x", checked, defaultChecked, onChange, className = "", ...props },
  ref
) {
  const [localChecked, setLocalChecked] = React.useState(defaultChecked || false);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : localChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setLocalChecked(e.target.checked);
    }
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <label className={`font-mono text-sm inline-flex items-center gap-2 cursor-pointer select-none ${className}`}>
      <input
        type="checkbox"
        ref={ref}
        checked={isChecked}
        onChange={handleChange}
        className="sr-only"
        {...props}
      />
      <span className="text-au-line font-bold transition-colors hover:text-au-accent">
        [{isChecked ? checkedChar : " "}]
      </span>
      {label && <span className="text-au-fg">{label}</span>}
    </label>
  );
});

// ─── ASCIISwitch ──────────────────────────────────────────────
export interface ASCIISwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  variant?: "slider" | "text";
}

export const ASCIISwitch = forwardRef<HTMLInputElement, ASCIISwitchProps>(function ASCIISwitch(
  { label, variant = "slider", checked, defaultChecked, onChange, className = "", ...props },
  ref
) {
  const [localChecked, setLocalChecked] = React.useState(defaultChecked || false);
  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : localChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setLocalChecked(e.target.checked);
    }
    if (onChange) {
      onChange(e);
    }
  };

  const switchVisual = variant === "slider"
    ? `[${isChecked ? "—o" : "o—"}]`
    : `[${isChecked ? "ON" : "OFF"}]`;

  return (
    <label className={`font-mono text-sm inline-flex items-center gap-2 cursor-pointer select-none ${className}`}>
      <input
        type="checkbox"
        ref={ref}
        checked={isChecked}
        onChange={handleChange}
        className="sr-only"
        {...props}
      />
      <span className={`font-bold transition-colors ${isChecked ? "text-au-accent" : "text-au-muted"}`}>
        {switchVisual}
      </span>
      {label && <span className="text-au-fg">{label}</span>}
    </label>
  );
});

// ─── ASCIIRadioGroup ──────────────────────────────────────────
interface RadioGroupContextType {
  value?: string;
  name?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RadioGroupContext = React.createContext<RadioGroupContextType | null>(null);

export interface ASCIIRadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string;
  defaultValue?: string;
  name?: string;
  onChange?: (value: string) => void;
  children: React.ReactNode;
}

export const ASCIIRadioGroup = forwardRef<HTMLDivElement, ASCIIRadioGroupProps>(function ASCIIRadioGroup(
  { value, defaultValue, name, onChange, children, className = "", ...props },
  ref
) {
  const [localValue, setLocalValue] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : localValue;

  const handleRadioChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!isControlled) {
      setLocalValue(val);
    }
    if (onChange) {
      onChange(val);
    }
  }, [isControlled, onChange]);

  const contextValue = React.useMemo(() => ({
    value: currentValue,
    name,
    onChange: handleRadioChange,
  }), [currentValue, name, handleRadioChange]);

  return (
    <RadioGroupContext.Provider value={contextValue}>
      <div ref={ref} role="radiogroup" className={`space-y-2 ${className}`} {...props}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
});

export interface ASCIIRadioGroupItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "name"> {
  label?: string;
  value: string;
}

export const ASCIIRadioGroupItem = forwardRef<HTMLInputElement, ASCIIRadioGroupItemProps>(function ASCIIRadioGroupItem(
  { label, value, className = "", ...props },
  ref
) {
  const context = React.useContext(RadioGroupContext);
  if (!context) {
    throw new Error("ASCIIRadioGroupItem must be used within an ASCIIRadioGroup");
  }

  const isChecked = context.value === value;

  return (
    <label className={`font-mono text-sm inline-flex items-center gap-2 cursor-pointer select-none ${className}`}>
      <input
        type="radio"
        ref={ref}
        name={context.name}
        value={value}
        checked={isChecked}
        onChange={context.onChange}
        className="sr-only"
        {...props}
      />
      <span className="text-au-line font-bold transition-colors hover:text-au-accent">
        ({isChecked ? "●" : " "})
      </span>
      {label && <span className="text-au-fg">{label}</span>}
    </label>
  );
});
