"use client";

import { ReactNode } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";

export function MagneticWrap({ children }: { children: ReactNode }) {
  const ref = useMagnetic(15);

  return (
    <div ref={ref} className="inline-flex transition-transform duration-150 ease-out">
      {children}
    </div>
  );
}
