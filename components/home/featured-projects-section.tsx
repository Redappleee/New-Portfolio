import Link from "next/link";
import { SectionHeading } from "@/components/common/section-heading";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";
import { Project } from "@/types";

export function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => project.featured).slice(0, 2);

  return (
    <section className="section-shell space-y-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected projects with measurable product outcomes"
          description="A mix of premium landing pages, scalable apps, and conversion-focused systems."
        />
        <Button asChild variant="outline">
          <Link href="/projects">View All Projects</Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
