import { Skill, TimelineItem, Service, Testimonial } from "@/types";

export const skills: Skill[] = [
  { name: "Next.js / React", value: 95, category: "frontend" },
  { name: "TypeScript", value: 70, category: "frontend" },
  { name: "Tailwind / Motion", value: 80, category: "frontend" },
  { name: "Node.js / APIs", value: 95, category: "backend" },
  { name: "MongoDB / Mongoose", value: 93, category: "backend" },
  { name: "System Design", value: 80, category: "backend" },
  { name: "Product UX", value: 98, category: "uiux" },
  { name: "Visual Direction", value: 88, category: "uiux" },
  { name: "Accessibility", value: 89, category: "uiux" },
  { name: "Figma", value: 95, category: "tools" },
  { name: "GSAP", value: 90, category: "tools" },
  { name: "Framer Motion", value: 91, category: "tools" }
];

export const timeline: TimelineItem[] = [
  {
    period: "2025 - Present",
    title: "Bachelors in Computer Science & Engineering",
    company: "Integral University",
    description:
      "Pursuing a Bachelor's degree in Computer Science & Engineering with a focus on software development, web technologies, data structures, algorithms, and modern computing practices."
  },
  {
    period: "2022 - 2025",
    title: "Diploma in Computer Science & Engineering",
    company: "Integral University",
    description:
      "Developing foundations in computer science while building real-world projects in web development, UI/UX design."
  },
];

export const services: Service[] = [
  {
    title: "Product UI/UX",
    description: "Interface systems, high-fidelity prototypes, and usability-first interaction design.",
    icon: "Layers"
  },
  {
    title: "Modern Web Development",
    description: "Performant full-stack applications with clean architecture and robust deployment.",
    icon: "Code2"
  },
  {
    title: "Motion Design",
    description: "Strategic animations using GSAP and Framer Motion for memorable storytelling.",
    icon: "Sparkles"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Olivia Chen",
    role: "Product Director, Verta",
    quote:
      "The final product feels premium in every interaction. It improved both our conversion metrics and brand perception."
  },
  {
    name: "Marcus Reed",
    role: "Founder, Astra Commerce",
    quote:
      "Fast, thoughtful, and detail-obsessed. The motion system alone made our platform stand out in a crowded space."
  },
  {
    name: "Priya Nair",
    role: "Design Lead, Northline",
    quote:
      "A rare blend of engineering rigor and design taste. The collaboration was seamless from kickoff to launch."
  }
];
