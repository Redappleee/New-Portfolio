import { Skill, TimelineItem, Service, Testimonial } from "@/types";

export const skills: Skill[] = [
  { name: "Next.js / React", value: 95, category: "frontend" },
  { name: "TypeScript", value: 92, category: "frontend" },
  { name: "Tailwind / Motion", value: 94, category: "frontend" },
  { name: "Node.js / APIs", value: 90, category: "backend" },
  { name: "MongoDB / Mongoose", value: 86, category: "backend" },
  { name: "System Design", value: 84, category: "backend" },
  { name: "Product UX", value: 91, category: "uiux" },
  { name: "Visual Direction", value: 88, category: "uiux" },
  { name: "Accessibility", value: 89, category: "uiux" },
  { name: "Figma", value: 90, category: "tools" },
  { name: "GSAP", value: 92, category: "tools" },
  { name: "Framer Motion", value: 91, category: "tools" }
];

export const timeline: TimelineItem[] = [
  {
    period: "2023 - Present",
    title: "Senior Frontend Engineer",
    company: "Orbital Labs",
    description:
      "Leading interactive web experiences for enterprise clients and mentoring a cross-functional frontend team."
  },
  {
    period: "2021 - 2023",
    title: "Full-Stack Developer",
    company: "Northline Digital",
    description:
      "Built scalable dashboards and content systems with modern React and Node architecture."
  },
  {
    period: "2019 - 2021",
    title: "UI Engineer",
    company: "Freelance",
    description:
      "Partnered with startups to design and ship polished landing pages and SaaS products."
  }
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
