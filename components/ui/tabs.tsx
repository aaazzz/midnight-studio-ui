"use client";

import { createContext, useContext, useState, type HTMLAttributes, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type TabsContextValue = {
  value: string;
  onChange: (value: string) => void;
};

const TabsContext = createContext<TabsContextValue>({
  value: "",
  onChange: () => {},
});

interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  onValueChange: (value: string) => void;
}

function Tabs({ value, onValueChange, className, ...props }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onChange: onValueChange }}>
      <div className={cn("", className)} {...props} />
    </TabsContext.Provider>
  );
}

function TabsList({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-1",
        className
      )}
      {...props}
    />
  );
}

interface TabsTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

function TabsTrigger({ value, className, children, ...props }: TabsTriggerProps) {
  const ctx = useContext(TabsContext);
  const isActive = ctx.value === value;

  return (
    <button
      onClick={() => ctx.onChange(value)}
      className={cn(
        "rounded-lg px-4 py-2 text-[12px] font-semibold tracking-wide transition-all duration-200",
        isActive
          ? "bg-[var(--color-surface-3)] text-[var(--color-text-primary)] shadow-[var(--shadow-card)]"
          : "text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface TabsContentProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
}

function TabsContent({ value, className, ...props }: TabsContentProps) {
  const ctx = useContext(TabsContext);
  if (ctx.value !== value) return null;

  return <div className={cn("", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
