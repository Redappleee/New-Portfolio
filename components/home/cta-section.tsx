import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="section-shell">
      <div className="glass relative overflow-hidden px-6 py-14 text-center sm:px-10">
        <div className="absolute inset-0 -z-10 bg-hero-radial opacity-70" />
        <span className="pill">Collaboration</span>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">
          Need a product that feels premium and performs flawlessly?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl">
          Let&apos;s design a custom web experience aligned with your business goals and user expectations.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild variant="accent" size="lg">
            <Link href="/contact">
              Start a Project <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">Explore Work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
