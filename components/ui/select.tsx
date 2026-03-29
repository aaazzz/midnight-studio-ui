import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface-3)] px-3 py-2",
          "text-[13px] text-[var(--color-text-primary)]",
          "transition-all duration-200",
          "focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)]",
          className
        )}
        {...props}
      />
    );
  }
);
Select.displayName = "Select";

export { Select };
