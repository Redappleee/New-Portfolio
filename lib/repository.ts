import { projects as projectSeed } from "@/data/projects";
import { connectDB } from "@/lib/db";
import { getLocalPosts } from "@/lib/content";
import { BlogPostModel } from "@/models/BlogPost";
import { ProjectModel } from "@/models/Project";
import { BlogPost, Project } from "@/types";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getProjects(): Promise<Project[]> {
  try {
    const db = await connectDB();
    if (!db) {
      return projectSeed;
    }
    const list = await ProjectModel.find().lean();
    if (!list.length) {
      return projectSeed;
    }
    return JSON.parse(JSON.stringify(list));
  } catch {
    return projectSeed;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const fallback = projectSeed.find((item) => item.slug.toLowerCase() === slug.toLowerCase()) || null;
  try {
    const db = await connectDB();
    if (!db) {
      return fallback;
    }
    const project = await ProjectModel.findOne({
      slug: { $regex: `^${escapeRegex(slug)}$`, $options: "i" }
    }).lean();
    return (project ? JSON.parse(JSON.stringify(project)) : null) || fallback;
  } catch {
    return fallback;
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const fallback = getLocalPosts();
  try {
    const db = await connectDB();
    if (!db) {
      return fallback;
    }
    const list = await BlogPostModel.find().lean();
    if (!list.length) {
      return fallback;
    }
    return JSON.parse(JSON.stringify(list));
  } catch {
    return fallback;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const fallback = getLocalPosts().find((item) => item.slug === slug) || null;
  try {
    const db = await connectDB();
    if (!db) {
      return fallback;
    }
    const post = await BlogPostModel.findOne({ slug }).lean();
    return (post ? JSON.parse(JSON.stringify(post)) : null) || fallback;
  } catch {
    return fallback;
  }
}
