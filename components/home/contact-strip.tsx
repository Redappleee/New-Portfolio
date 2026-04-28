import { Mail, MapPin, Phone } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "raiyanzuberi5586@gmail.com",
    href: "mailto:raiyanzuberi5586@gmail.com"
  },
  { icon: Phone, label: "Phone", value: "+1 (555) 109-2046", href: "tel:+15551092046" },
  { icon: MapPin, label: "Location", value: "Lucknow, UP", href: "https://maps.google.com/?q=Lucknow,+Uttar+Pradesh,+India" }
];

export function ContactStrip() {
  return (
    <section className="section-shell pt-0">
      <div className="grid gap-4 md:grid-cols-3">
        {contacts.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.label === "Location" ? "_blank" : undefined}
            rel={item.label === "Location" ? "noreferrer" : undefined}
            className="glass flex items-center gap-4 p-5 transition hover:border-accent"
          >
            <div className="rounded-full border border-border p-2">
              <item.icon className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-muted">{item.label}</p>
              <p className="font-medium text-ink">{item.value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
