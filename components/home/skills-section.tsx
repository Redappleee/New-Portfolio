"use client";

import { skills } from "@/data/skills";
import { SectionHeading } from "@/components/common/section-heading";
import { RadixTabs, RadixTabsContent, RadixTabsList, RadixTabsTrigger } from "@/components/ui/radix-tabs";
import { motion } from "framer-motion";

const categories = [
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "uiux", label: "UI/UX" },
  { value: "tools", label: "Tools" }
] as const;

export function SkillsSection() {
  return (
    <section className="section-shell space-y-10" id="skills">
      <SectionHeading
        eyebrow="Capabilities"
        title="Tools and systems I use to craft modern digital products"
        description="A blend of frontend craftsmanship, robust backend engineering, and product-focused design thinking."
      />

      <RadixTabs defaultValue="frontend" className="space-y-8">
        <RadixTabsList>
          {categories.map((category) => (
            <RadixTabsTrigger key={category.value} value={category.value}>
              {category.label}
            </RadixTabsTrigger>
          ))}
        </RadixTabsList>

        {categories.map((category) => (
          <RadixTabsContent key={category.value} value={category.value}>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills
                .filter((skill) => skill.category === category.value)
                .map((skill) => (
                  <div key={skill.name} className="glass p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-medium">{skill.name}</h3>
                      <span className="text-xs text-muted">{skill.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-border/50">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-accent"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </RadixTabsContent>
        ))}
      </RadixTabs>
    </section>
  );
}
