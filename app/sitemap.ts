import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3008";
  const projects = await getProjects();

  const staticRoutes = ["", "/about", "/projects", "/contact"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date()
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified: new Date()
  }));

  return [...staticRoutes, ...projectRoutes];
}
