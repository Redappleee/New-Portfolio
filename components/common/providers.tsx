"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/common/smooth-scroll";
import { CustomCursor } from "@/components/common/custom-cursor";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <SmoothScrollProvider>
        <CustomCursor />
        {children}
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
