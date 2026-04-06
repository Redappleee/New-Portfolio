import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function createParallax(target: Element, amount = 70) {
  return gsap.to(target, {
    yPercent: amount,
    ease: "none",
    scrollTrigger: {
      trigger: target,
      scrub: 1.2,
      start: "top bottom",
      end: "bottom top"
    }
  });
}
