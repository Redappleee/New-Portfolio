import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { BlogPost } from "@/types";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export function getLocalPosts(): BlogPost[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => path.join(POSTS_DIR, file));

  return files
    .map((filePath) => {
      const raw = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(raw);
      return {
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        coverImage: data.coverImage,
        tags: data.tags || [],
        publishedAt: data.publishedAt,
        readTime: data.readTime,
        content
      } as BlogPost;
    })
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
}
