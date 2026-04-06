"use client";

import * as Switch from "@radix-ui/react-switch";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const checked = mounted ? resolvedTheme === "dark" : true;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2">
      <Sun className="h-4 w-4 text-muted" />
      <Switch.Root
        checked={checked}
        onCheckedChange={(state) => setTheme(state ? "dark" : "light")}
        className="relative h-6 w-11 rounded-full bg-border transition data-[state=checked]:bg-accent"
        aria-label="Toggle theme"
      >
        <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-surface shadow transition data-[state=checked]:translate-x-[22px]" />
      </Switch.Root>
      <Moon className="h-4 w-4 text-muted" />
    </div>
  );
}
