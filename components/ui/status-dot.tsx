import { cn } from "@/lib/cn";

type StatusDotVariant = "success" | "warning" | "danger" | "info" | "accent" | "muted";

const dotColors: Record<StatusDotVariant, string> = {
  success: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  danger: "bg-[var(--color-danger)]",
  info: "bg-[var(--color-info)]",
  accent: "bg-[var(--color-accent)]",
  muted: "bg-[var(--color-text-tertiary)]",
};

interface StatusDotProps {
  variant?: StatusDotVariant;
  pulse?: boolean;
  className?: string;
}

function StatusDot({ variant = "muted", pulse = false, className }: StatusDotProps) {
  if (pulse) {
    return (
      <span className={cn("relative flex h-2 w-2", className)}>
        <span
          className={cn(
            "absolute inline-flex h-full w-full animate-ping rounded-full opacity-40",
            dotColors[variant]
          )}
        />
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            dotColors[variant]
          )}
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-block h-2 w-2 rounded-full",
        dotColors[variant],
        className
      )}
    />
  );
}

export { StatusDot };
export type { StatusDotVariant };
