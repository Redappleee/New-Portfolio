export type SkillCategory = "frontend" | "backend" | "uiux" | "tools";

export interface Skill {
  name: string;
  value: number;
  category: SkillCategory;
}

export interface Project {
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: "web" | "app" | "branding";
  coverImage: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  year: string;
  gallery: string[];
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  publishedAt: string;
  readTime: string;
  content: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  company: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}
