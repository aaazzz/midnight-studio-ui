"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SidebarNavItem = {
  label: string;
  href: string;
  icon?: ReactNode;
  active?: boolean;
};

export type SidebarNavGroup = {
  title?: string;
  items: SidebarNavItem[];
};

interface SidebarLayoutProps {
  brand: ReactNode;
  navGroups: SidebarNavGroup[];
  footer?: ReactNode;
  bgImage?: string;
  children: ReactNode;
  className?: string;
}

function SidebarLayout({
  brand,
  navGroups,
  footer,
  bgImage,
  children,
  className,
}: SidebarLayoutProps) {
  return (
    <div className={cn("flex h-screen", className)}>
      {/* Sidebar */}
      <aside className="flex w-[220px] flex-col border-r border-[var(--color-border)] bg-[var(--color-surface-1)]">
        {/* Brand */}
        <div className="px-5 py-5">{brand}</div>

        {/* Navigation groups */}
        <nav className="flex-1 px-3 py-1">
          {navGroups.map((group, gi) => (
            <div key={gi}>
              {gi > 0 && (
                <div className="mx-2 my-2 border-t border-[var(--color-border)]" />
              )}
              {group.title && (
                <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-[var(--color-text-tertiary)]">
                  {group.title}
                </p>
              )}
              {group.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group mb-0.5 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all duration-200",
                    item.active
                      ? "bg-[var(--color-accent-muted)] text-[var(--color-accent-hover)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[rgba(255,255,255,0.04)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  {item.icon && (
                    <span
                      className={cn(
                        "transition-colors duration-200",
                        item.active
                          ? "text-[var(--color-accent)]"
                          : "text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-secondary)]"
                      )}
                    >
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                  {item.active && (
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  )}
                </a>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        {footer && (
          <div className="border-t border-[var(--color-border)] px-4 py-3.5">
            {footer}
          </div>
        )}
      </aside>

      {/* Main content */}
      <main className="relative flex-1 overflow-auto bg-[var(--color-surface-0)] p-8">
        {bgImage && (
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.15]"
            style={{
              backgroundImage: `url('${bgImage}')`,
              filter: "blur(1.5px) brightness(0.6)",
            }}
          />
        )}
        <div className="relative z-10">{children}</div>
      </main>
    </div>
  );
}

/**
 * Sidebar user footer — reusable avatar + name + role pattern
 */
function SidebarUser({
  name,
  role,
  actions,
}: {
  name: string;
  role?: string;
  actions?: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-surface-3)] text-[11px] font-semibold text-[var(--color-text-secondary)]">
          {name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-medium text-[var(--color-text-primary)]">
            {name}
          </p>
          {role && (
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
              {role}
            </p>
          )}
        </div>
      </div>
      {actions}
    </div>
  );
}

export { SidebarLayout, SidebarUser };
