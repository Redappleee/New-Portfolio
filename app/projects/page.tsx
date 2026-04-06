import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { getProjects } from "@/lib/repository";

export const metadata: Metadata = {
  title: "Projects"
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsGrid projects={projects} />;
}
