import { Github, Linkedin, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeading } from "@/components/common/section-heading";

const socials = [
  { label: "GitHub", href: "https://github.com/Redappleee?tab=repositories", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/raiyan-islam-838913255?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: Linkedin
  },
  { label: "Email", href: "mailto:raiyanzuberi5586@gmail.com", icon: Mail }
];

export function ContactSection() {
  return (
    <section className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let&apos;s discuss your next product"
        description="Share your goals, timeline, and constraints. I will respond with a focused execution plan."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <ContactForm />

        <aside className="space-y-4">
          <article className="glass p-6">
            <h3 className="font-display text-2xl">Social Links</h3>
            <div className="mt-5 grid gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border p-3 text-sm transition hover:border-accent hover:text-accent"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </a>
              ))}
            </div>
          </article>

          <article className="glass p-6">
            <h3 className="font-display text-xl">Availability</h3>
            <p className="mt-3 text-sm">Currently accepting selected projects for Q2/Q3 product launches.</p>
          </article>
        </aside>
      </div>
    </section>
  );
}
