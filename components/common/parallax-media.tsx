"use client";

import { ReactNode, useRef } from "react";
import { useParallax } from "@/hooks/use-parallax";

export function ParallaxMedia({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref, -12);

  return <div ref={ref}>{children}</div>;
}
