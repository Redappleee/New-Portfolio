"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticWrap } from "@/components/common/magnetic-wrap";

const HeroScene = dynamic(() => import("@/components/home/hero-scene").then((mod) => mod.HeroScene), {
  ssr: false
});

export function HeroSection() {
  const enable3D = process.env.NEXT_PUBLIC_ENABLE_3D_HERO !== "false";

  return (
    <section className="relative overflow-hidden border-b border-border/40 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="absolute inset-0 -z-20 bg-hero-radial" />
      {enable3D ? <HeroScene /> : null}
      {!enable3D ? (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            aria-hidden
            animate={{ x: [0, 28, -16, 0], y: [0, -20, 10, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-20 top-14 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          />
          <motion.div
            aria-hidden
            animate={{ x: [0, -24, 18, 0], y: [0, 16, -14, 0], scale: [1, 0.94, 1.05, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-8 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl"
          />
          <motion.div
            aria-hidden
            animate={{ x: [0, 12, -8, 0], y: [0, -10, 12, 0], scale: [1, 1.06, 0.98, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-4 left-1/3 h-56 w-56 rounded-full bg-orange-300/20 blur-3xl"
          />
        </div>
      ) : null}

      <div className="section-shell py-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl space-y-7"
        >
          <h1 className="font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
            I Build Digital Products That Feel <span className="text-accent">Alive</span>.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg">
            Full-stack developer focused on high-performance interfaces, premium interaction design, and scalable
            architecture for modern brands.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticWrap>
              <Button asChild size="lg" variant="accent">
                <Link href="/projects">
                  View Projects <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </MagneticWrap>

            <MagneticWrap>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Let&apos;s Collaborate</Link>
              </Button>
            </MagneticWrap>
          </div>

          <div className="grid max-w-2xl gap-3 text-sm text-muted sm:grid-cols-3">
            <div className="glass p-4">15+ Academic & Personal Projects</div>
            <div className="glass p-4">Full-Stack & UI/UX Developer</div>
            <div className="glass p-4">15+ Projects Designed & Developed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
