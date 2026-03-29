import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    return (
      <label
        htmlFor={id}
        className={cn(
          "inline-flex items-center gap-1.5 text-[12px] text-[var(--color-text-secondary)] cursor-pointer",
          className
        )}
      >
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="rounded border-[var(--color-border-strong)] bg-[var(--color-surface-3)] text-[var(--color-accent)] focus:ring-[var(--color-accent)]"
          {...props}
        />
        {label && <span>{label}</span>}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
