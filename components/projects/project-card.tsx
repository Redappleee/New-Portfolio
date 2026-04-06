"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 180, damping: 17 }}
      className="group overflow-hidden rounded-3xl border border-border/70 bg-surface shadow-card"
    >
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
      </Link>

      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.15em] text-muted">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3 className="font-display text-2xl">{project.title}</h3>
        <p>{project.summary}</p>

        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
            <Github className="h-4 w-4" /> Code
          </a>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
            Live Demo <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
