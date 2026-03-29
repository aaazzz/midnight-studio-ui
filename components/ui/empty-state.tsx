import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  message: string;
}

function EmptyState({ message, className, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-12 text-center text-[13px] text-[var(--color-text-tertiary)]",
        className
      )}
      {...props}
    >
      {message}
    </div>
  );
}

export { EmptyState };
