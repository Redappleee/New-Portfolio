"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapReveal(ref: RefObject<HTMLElement | null>, selector = ".reveal") {
  useEffect(() => {
    if (!ref.current) {
      return;
    }

    const elements = ref.current.querySelectorAll(selector);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      elements.forEach((element, index) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: index * 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%"
            }
          }
        );
      });
    });

    return () => mm.revert();
  }, [ref, selector]);
}
