import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "accent" | "success" | "warning" | "danger" | "info" | "muted";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:
    "bg-[rgba(255,255,255,0.06)] text-[var(--color-text-secondary)]",
  accent:
    "bg-[var(--color-accent-muted)] text-[var(--color-accent)]",
  success:
    "bg-[var(--color-success-muted)] text-[var(--color-success)]",
  warning:
    "bg-[var(--color-warning-muted)] text-[var(--color-warning)]",
  danger:
    "bg-[var(--color-danger-muted)] text-[var(--color-danger)]",
  info:
    "bg-[var(--color-info-muted)] text-[var(--color-info)]",
  muted:
    "bg-[rgba(255,255,255,0.05)] text-[var(--color-text-tertiary)]",
};

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
