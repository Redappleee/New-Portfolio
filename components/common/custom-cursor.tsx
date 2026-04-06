"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 170, damping: 20, mass: 0.3 });
  const ringY = useSpring(mouseY, { stiffness: 170, damping: 20, mass: 0.3 });

  useEffect(() => {
    const shouldEnable = window.matchMedia("(min-width: 769px)").matches;
    setEnabled(shouldEnable);

    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY }} />
      <motion.div className="cursor-dot" style={{ x: mouseX, y: mouseY }} />
    </>
  );
}
