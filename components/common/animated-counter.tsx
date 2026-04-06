"use client";

import { useEffect, useState } from "react";

export function AnimatedCounter({ value, duration = 1100 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const steps = 42;

    const interval = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / steps, 1);
      setCount(Math.floor(value * progress));

      if (progress >= 1) {
        window.clearInterval(interval);
      }
    }, duration / steps);

    return () => window.clearInterval(interval);
  }, [value, duration]);

  return <>{count}</>;
}
