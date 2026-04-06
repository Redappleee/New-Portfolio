"use client";

import { RefObject, useEffect } from "react";
import { createParallax } from "@/animations/gsap";

export function useParallax(ref: RefObject<HTMLElement | null>, amount = 20) {
  useEffect(() => {
    if (!ref.current) {
      return;
    }

    const tween = createParallax(ref.current, amount);

    return () => {
      tween.kill();
    };
  }, [ref, amount]);
}
