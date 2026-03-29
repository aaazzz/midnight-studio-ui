import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { PageHeader } from "../page-header";

interface ListPageLayoutProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  filters?: ReactNode;
  count?: { shown: number; total: number };
  children: ReactNode;
  className?: string;
}

function ListPageLayout({
  title,
  description,
  actions,
  filters,
  count,
  children,
  className,
}: ListPageLayoutProps) {
  return (
    <div className={cn("", className)}>
      <PageHeader title={title} description={description} actions={actions} />

      {(filters || count) && (
        <div className="animate-fade-in-up stagger-1 mb-4">
          {filters && (
            <div className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] px-4 py-3">
              {filters}
            </div>
          )}
          {count && (
            <p className="text-[12px] text-[var(--color-text-tertiary)]">
              {count.shown === count.total
                ? `${count.total} items`
                : `${count.shown} / ${count.total} items`}
            </p>
          )}
        </div>
      )}

      <div className="animate-fade-in-up stagger-2">{children}</div>
    </div>
  );
}

export { ListPageLayout };
