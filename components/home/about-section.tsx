"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/common/section-heading";
import { AnimatedCounter } from "@/components/common/animated-counter";
import { ParallaxMedia } from "@/components/common/parallax-media";

const counters = [
  { label: "Years Experience", value: 4 },
  { label: "Projects Delivered", value: 15 },
  { label: "Appriciated By", value: 100 }
];

export function AboutSection() {
  return (
    <section className="section-shell grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
      <ParallaxMedia>
        <div className="reveal relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
          <Image
            src="/images/profile/hero.png"
            alt="Portrait"
            fill
            className="object-cover"
          />
        </div>
      </ParallaxMedia>

      <div className="space-y-8">
        <SectionHeading
          eyebrow="About"
          title="I design and engineer polished experiences from concept to launch."
          description="I combine visual systems, frontend architecture, and backend reliability to ship products that feel as premium as they perform."
        />

        <p className="reveal">
          My approach blends product strategy with execution discipline. Every decision is guided by user flow, brand tone,
          and technical durability.
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {counters.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass p-5"
            >
              <p className="font-display text-3xl text-ink">
                <AnimatedCounter value={item.value} />+
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.17em]">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
