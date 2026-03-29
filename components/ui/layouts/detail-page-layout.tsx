import { type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface DetailPageLayoutProps {
  breadcrumb: { label: string; href: string };
  title: string;
  subtitle?: string;
  description?: string;
  actions?: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

function DetailPageLayout({
  breadcrumb,
  title,
  subtitle,
  description,
  actions,
  meta,
  children,
  footer,
  className,
}: DetailPageLayoutProps) {
  return (
    <div className={cn("animate-fade-in-up mx-auto max-w-2xl", className)}>
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Link
              href={breadcrumb.href}
              className="text-[12px] text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-text-secondary)]"
            >
              {breadcrumb.label}
            </Link>
            <span className="text-[var(--color-text-tertiary)]">/</span>
          </div>
          <h1 className="font-mono text-xl font-semibold tracking-tight text-[var(--color-accent-hover)]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-0.5 text-[13px] text-[var(--color-text-secondary)]">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="mt-1.5 text-[13px] text-[var(--color-text-secondary)]">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>

      {/* Meta card */}
      {meta && (
        <div className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-5">
          {meta}
        </div>
      )}

      {/* Content sections */}
      <div className="space-y-6">{children}</div>

      {/* Footer */}
      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
}

export { DetailPageLayout };
