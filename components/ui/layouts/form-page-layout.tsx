import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { PageHeader } from "../page-header";

interface FormPageLayoutProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

function FormPageLayout({
  title,
  description,
  children,
  className,
}: FormPageLayoutProps) {
  return (
    <div className={cn("mx-auto max-w-2xl", className)}>
      <PageHeader title={title} description={description} />
      <div className="animate-fade-in-up stagger-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6">
        {children}
      </div>
    </div>
  );
}

export { FormPageLayout };
