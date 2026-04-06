import { Code2, Layers, Sparkles } from "lucide-react";
import { services } from "@/data/skills";
import { SectionHeading } from "@/components/common/section-heading";

const icons = { Layers, Code2, Sparkles };

export function ServicesSection() {
  return (
    <section className="section-shell space-y-10">
      <SectionHeading
        eyebrow="Services"
        title="End-to-end support from concept to scale"
        description="From high-fidelity UX to production engineering, each engagement is focused on outcomes and long-term maintainability."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon as keyof typeof icons] ?? Sparkles;
          return (
            <article key={service.title} className="glass p-7">
              <Icon className="mb-6 h-6 w-6 text-accent" />
              <h3 className="font-display text-2xl">{service.title}</h3>
              <p className="mt-3">{service.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
