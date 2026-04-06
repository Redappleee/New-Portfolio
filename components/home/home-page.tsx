"use client";

import { useRef } from "react";
import { Project } from "@/types";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { SkillsSection } from "@/components/home/skills-section";
import { FeaturedProjectsSection } from "@/components/home/featured-projects-section";
import { TimelineSection } from "@/components/home/timeline-section";
import { ServicesSection } from "@/components/home/services-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CtaSection } from "@/components/home/cta-section";
import { ContactStrip } from "@/components/home/contact-strip";
import { ContactSection } from "@/components/home/contact-section";

interface HomePageProps {
  projects: Project[];
}

export function HomePage({ projects }: HomePageProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGsapReveal(ref);

  return (
    <div ref={ref}>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjectsSection projects={projects} />
      <TimelineSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection />
      <CtaSection />
      <ContactStrip />
    </div>
  );
}
