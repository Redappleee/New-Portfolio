"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/data/skills";
import { SectionHeading } from "@/components/common/section-heading";

export function TestimonialsSection() {
  const items = useMemo(() => testimonials, []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4200);

    return () => clearInterval(timer);
  }, [items.length]);

  const active = items[index];

  return (
    <section className="section-shell space-y-10">
      <SectionHeading
        eyebrow="Testimonials"
        title="What collaborators say"
        description="Feedback from founders, design leaders, and product teams."
      />

      <div className="glass relative overflow-hidden p-8 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="space-y-4"
          >
            <p className="font-display text-2xl leading-snug sm:text-3xl">“{active.quote}”</p>
            <div>
              <p className="font-semibold">{active.name}</p>
              <p className="text-sm">{active.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition ${index === i ? "w-8 bg-accent" : "w-2.5 bg-border"}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
