import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/common/section-heading";
import { skills, timeline } from "@/data/skills";

export const metadata: Metadata = {
  title: "About"
};

const certificates = [
  {
    title: "Meta Front-End Developer",
    issuer: "Meta",
    issued: "2024",
    previewImage:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
    credentialUrl: "https://www.coursera.org/"
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "2025",
    previewImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    credentialUrl: "https://www.credly.com/"
  },
  {
    title: "Foundations of User Experience (UX) Design",
    issuer: "Google (Coursera)",
    issued: "August 10, 2024",
    previewImage: "/images/projects/coursera-c.png",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/X38WUCTJOYZ4?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course"
  },
  {
    title: "The Complete 2024 Web Development Bootcamp",
    issuer: "Udemy",
    issued: "2024",
    previewImage:
      "/images/projects/udemyc.jpg",
    credentialUrl: "https://www.udemy.com/certificate/UC-ce60192b-23de-44bb-9671-f41c0bcc1eeb/"
  }
];

export default function AboutPage() {
  return (
    <div>
      <section className="section-shell grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Biography"
            title="Full-stack engineer with a product-first mindset"
            description="I help teams ship expressive digital products with resilient architecture and measurable impact."
          />
          <p>
            Over the last decade, I have collaborated with startups and enterprise teams to transform product goals into
            elegant user experiences. I care deeply about performance, accessibility, and the emotional quality of digital
            interaction.
          </p>
          <p>
            My workflow combines design thinking, rapid prototyping, and production-grade engineering. I move comfortably
            from Figma explorations to API design and deployment architecture.
          </p>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
          <Image
            src="/images/profile/hero.png"
            alt="Developer portrait"
            fill
            className="object-cover"
          />
        </div>
      </section>

      <section className="section-shell space-y-8 pt-0">
        <SectionHeading eyebrow="Skills" title="Core strengths" />
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map((skill) => (
            <article key={skill.name} className="glass flex items-center justify-between p-4">
              <h3 className="font-medium">{skill.name}</h3>
              <span className="text-sm text-muted">{skill.value}%</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell space-y-8 pt-0">
        <SectionHeading eyebrow="Timeline" title="Experience & education" />
        <div className="grid gap-4">
          {timeline.map((item) => (
            <article key={item.period} className="glass p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.period}</p>
              <h3 className="mt-2 font-display text-2xl">{item.title}</h3>
              <p className="font-medium">{item.company}</p>
              <p className="mt-2">{item.description}</p>
            </article>
          ))}
          <article className="glass p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">2015 - 2019</p>
            <h3 className="mt-2 font-display text-2xl">B.Sc. in Computer Science</h3>
            <p className="font-medium">University of California</p>
            <p className="mt-2">Focused on software engineering, interaction design, and distributed systems.</p>
          </article>
        </div>
      </section>

      <section className="section-shell space-y-6 pt-0">
        <SectionHeading
          eyebrow="Certificates"
          title="Verified certifications"
          description="Industry-recognized credentials in frontend engineering, cloud fundamentals, and UX."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {certificates.map((certificate) => (
            <article key={certificate.title} className="group overflow-hidden rounded-3xl border border-border/70 bg-surface shadow-card">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={certificate.previewImage}
                  alt={`${certificate.title} preview`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">Issued {certificate.issued}</p>
                <h3 className="mt-2 font-display text-2xl">{certificate.title}</h3>
                <p className="mt-1 text-sm">{certificate.issuer}</p>
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-accent"
                >
                  View Credential <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
