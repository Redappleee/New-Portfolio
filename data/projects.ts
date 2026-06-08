import { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "DeenxZikr",
    slug: "deen-x-zikr",
    summary:
      "Deen X Zikr is a modern Islamic spiritual web app (PWA) built with Next.js + TypeScript, focused on daily worship with a calm, minimal, premium UI.",
    description:
      "Deen X Zikr is a modern, minimal Islamic spiritual web app designed as a calm daily companion for worship. It brings essential Islamic tools into one clean experience: accurate prayer times, Qibla direction, immersive Quran reading (including a dedicated word-by-word Para section), Hadith, Dhikr tools, Islamic calendar, and Ramadan-focused guidance. The platform supports secure login with email/password and Google, personalized progress, bookmarks and favorites, and web push prayer reminders. Built as a responsive Progressive Web App with Next.js and MongoDB, it is optimized for performance, clarity, and a respectful, serene user experience across mobile and desktop.",
    category: "web",
    coverImage: "/images/projects/image.png",
    tags: ["Next.js", "TypeScript", "NextAuth", "TailwindCSS", "MongoDB"],
    githubUrl: "https://github.com/Redappleee/deen-x-zikr",
    liveUrl: "https://deen-x-zikr.onrender.com/",
    featured: true,
    year: "2026",
    gallery: [
      "/images/projects/Deenxzikr1.png",
      "/images/projects/Deenxzikr2.png",
      "/images/projects/Deenxzikr4.png",
      "/images/projects/Deenxzikr5.png"
    ]
  },
  {
    title: "RedxPMA",
    slug: "red-x-pma-product-management-app",
    summary:
      "RedxPMA is a product management web application designed to help teams organize, track, and manage product development tasks, workflows, and project progress efficiently.",
    description:
      "RedxPMA is a premium product management SaaS platform designed to help teams manage product development, workflows, and collaboration efficiently. The application includes secure authentication with JWT and Google OAuth, role-based access control, real-time updates using Socket.io, and a powerful dashboard with analytics and activity tracking. Built with Next.js 15, TypeScript, Tailwind CSS, Express, and MongoDB, the platform provides a modern UI with smooth animations, dark/light mode, and scalable architecture for real-world product management environments.",
    category: "web",
    coverImage: "/images/projects/PMA8.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "JWT Authentication"],
    githubUrl: "https://github.com/Redappleee/RedxPMA",
    liveUrl: "https://redx-pma-netk.vercel.app/",
    featured: true,
    year: "2026",
    gallery: ["/images/projects/PMA7.png", "/images/projects/PMA5.png"]
  },
  {
    title: "Voicelens",
    slug: "Voicelens",
    summary: "A voice recognition and transcription app that helps users convert speech to text in real-time.",
    description:
      "Voicelens is a cutting-edge voice recognition app that provides accurate speech-to-text conversion in real-time. The app features a clean, intuitive interface with advanced noise cancellation and support for multiple languages. Built with modern web technologies, Voicelens ensures seamless performance across devices.",
    category: "web",
    coverImage: "/images/projects/AuditAI1.png",
    tags: ["Next.js", "Supabase", "Express.js", "OpenAI API"],
    githubUrl: "https://github.com/Redappleee/Audit-AI",
    liveUrl: "https://audit-ai-pi-lemon.vercel.app/",
    featured: false,
    year: "2026",
    gallery: ["/images/projects/AuditAI2.png", "/images/projects/AuditAI3.png"]
  },
  {
    title: "AuditAI",
    slug: "AuditAI",
    summary: "An AI-powered audit and compliance platform that automates document analysis, risk assessment, compliance checks, and report generation to improve auditing efficiency and accuracy.",
    description:
      "Audit AI is an intelligent auditing and compliance management platform that leverages AI to analyze audit documents, identify risks and compliance gaps, generate automated reports, and provide actionable insights. The system streamlines the audit process, reduces manual effort, and enhances decision-making through a secure, user-friendly, and scalable web application.",
    category: "web",
    coverImage: "/images/projects/AuditAI1.png",
    tags: ["Next.js", "Supabase", "Express.js", "OpenAI API"],
    githubUrl: "https://github.com/Redappleee/Audit-AI",
    liveUrl: "https://audit-ai-pi-lemon.vercel.app/",
    featured: false,
    year: "2026",
    gallery: ["/images/projects/AuditAI2.png", "/images/projects/AuditAI3.png"]
  },
  {
    title: "The Baker's & Co.",
    slug: "the-bakers-and-co",
    summary: "Portfolio and booking experience for a bakery shop.",
    description:
      "The Baker's & Co. is a premium bakery brand concept with a polished storytelling layout, elevated typography, and a conversion-focused booking experience. The design balances warmth and product-led presentation with a refined visual system built for a modern food brand.",
    category: "branding",
    coverImage: "/images/projects/bakery1.png",
    tags: ["Figma", "Wireframing", "Design", "UI/UX"],
    githubUrl:
      "https://www.figma.com/proto/y4hLrdSkAnFwd0UCXjw65f/The-Baker-s---Co.?page-id=0%3A1&node-id=1-2&t=pvVOo8anC2Df8leA-1",
    liveUrl:
      "https://www.figma.com/proto/y4hLrdSkAnFwd0UCXjw65f/The-Baker-s---Co.?page-id=0%3A1&node-id=1-2&t=pvVOo8anC2Df8leA-1",
    featured: false,
    year: "2024",
    gallery: ["/images/projects/bakery1.png"]
  },
  {
    title: "Pokedex",
    slug: "pokedex",
    summary: "A Pokedex is a web app that displays information about Pokemon using data from the PokeAPI.",
    description:
      "The Pokedex is a web-based application that allows users to search and explore different Pokemon and view their details such as type, abilities, stats, and images. The application fetches real-time data from the PokeAPI and displays it through a simple and interactive user interface.",
    category: "web",
    coverImage: "/images/projects/pokeball.jpg",
    tags: ["HTML", "CSS", "JavaScript", "PokeAPI"],
    githubUrl: "https://github.com/Redappleee/Pokedex",
    liveUrl: "https://redappleee.github.io/Pokedex/",
    featured: false,
    year: "2024",
    gallery: ["/images/projects/Pokedex1.png", "/images/projects/Pokedex2.png"]
  },
];
