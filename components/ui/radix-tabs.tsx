"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const RadixTabs = Tabs.Root;

export function RadixTabsList({ className, ...props }: Tabs.TabsListProps) {
  return (
    <Tabs.List
      className={cn("inline-flex rounded-full border border-border p-1 backdrop-blur-sm", className)}
      {...props}
    />
  );
}

export function RadixTabsTrigger({ className, ...props }: Tabs.TabsTriggerProps) {
  return (
    <Tabs.Trigger
      className={cn(
        "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition data-[state=active]:bg-ink data-[state=active]:text-surface",
        className
      )}
      {...props}
    />
  );
}

export const RadixTabsContent = Tabs.Content;
