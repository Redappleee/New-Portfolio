import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" }
];

const socials = [
  { href: "https://github.com/Redappleee?tab=repositories", icon: Github, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/raiyan-islam-838913255?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: Linkedin,
    label: "LinkedIn"
  },
  { href: "mailto:raiyanzuberi5586@gmail.com", icon: Mail, label: "Email" }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50">
      <div className="section-shell py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <h3 className="font-display text-xl">Let&apos;s build bold products.</h3>
            <p>Crafting premium digital experiences with performance and motion in balance.</p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className="block text-sm transition hover:text-accent">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted">Socials</h4>
            <div className="flex gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition hover:border-accent hover:text-accent"
                  aria-label={item.label}
                >
                  <item.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-6 text-sm text-muted">
          © {new Date().getFullYear()} Raiyan Islam. Built with Next.js, GSAP, Framer Motion.
        </div>
      </div>
    </footer>
  );
}
