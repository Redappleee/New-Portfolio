import type { Metadata } from "next";
import { SectionHeading } from "@/components/common/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { MapEmbed } from "@/components/contact/map-embed";

export const metadata: Metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <section className="section-shell space-y-10">
      <SectionHeading
        eyebrow="Contact"
        title="Let&apos;s build something exceptional together"
        description="Share your vision and timeline. I will reply with a clear strategy and next steps."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <ContactForm />
        <div className="space-y-6">
          <MapEmbed />
          <article className="glass p-6">
            <h3 className="font-display text-2xl">Direct Channels</h3>
            <div className="mt-4 space-y-2 text-sm">
              <p>Email: raiyanzuberi5586@gmail.com</p>
              <p>
                LinkedIn:
                {" "}
                https://www.linkedin.com/in/raiyan-islam-838913255?utm_source=share_via&utm_content=profile&utm_medium=member_android
              </p>
              <p>Availability: Open for freelance and product partnerships</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
