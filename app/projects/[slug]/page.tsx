import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowUpRight, Github } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/lib/repository";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug.toLowerCase());

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();
  if (slug !== normalizedSlug) {
    redirect(`/projects/${normalizedSlug}`);
  }

  const project = await getProjectBySlug(normalizedSlug);

  if (!project) {
    notFound();
  }

  const coverImage = typeof project.coverImage === "string" && project.coverImage ? project.coverImage : "/images/projects/pokeball.jpg";
  const gallery =
    Array.isArray(project.gallery) && project.gallery.length
      ? project.gallery.filter((image): image is string => Boolean(image))
      : [coverImage];
  const tags = Array.isArray(project.tags) ? project.tags.filter((tag): tag is string => Boolean(tag)) : [];
  const githubUrl = project.githubUrl || "#";
  const liveUrl = project.liveUrl || "#";

  return (
    <article className="section-shell space-y-10">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{project.category}</p>
        <h1 className="font-display text-4xl sm:text-5xl">{project.title}</h1>
        <p className="max-w-3xl text-base sm:text-lg">{project.description}</p>

        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <a href={githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a href={liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
            Live Demo <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link href="/projects" className="hover:text-accent">
            Back to Projects
          </Link>
        </div>
      </div>

      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border">
        <Image src={coverImage} alt={project.title} fill className="object-cover" priority />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {gallery.map((image, index) => (
          <div key={`${image}-${index}`} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border">
            <Image src={image} alt={`${project.title} gallery ${index + 1}`} fill className="object-cover" loading="lazy" />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full border border-border px-4 py-1 text-xs uppercase tracking-[0.12em] text-muted">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
