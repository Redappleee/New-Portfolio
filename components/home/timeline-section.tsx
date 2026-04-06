import { timeline } from "@/data/skills";
import { SectionHeading } from "@/components/common/section-heading";

export function TimelineSection() {
  return (
    <section className="section-shell space-y-10">
      <SectionHeading
        eyebrow="Journey"
        title="Experience timeline"
        description="A progression from independent product execution to leading high-impact engineering initiatives."
      />

      <div className="relative ml-2 border-l border-border pl-8">
        {timeline.map((item) => (
          <div key={item.period} className="relative mb-10 last:mb-0">
            <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-accent" />
            <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">{item.period}</p>
            <h3 className="font-display text-2xl">{item.title}</h3>
            <p className="font-medium text-ink/80 dark:text-surface/80">{item.company}</p>
            <p className="mt-3 max-w-3xl">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
