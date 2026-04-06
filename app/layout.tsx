import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Providers } from "@/components/common/providers";
import { Preloader } from "@/components/common/preloader";
import { PageTransition } from "@/components/common/page-transition";

export const metadata: Metadata = {
  title: {
    default: "Raiyan Islam | Premium Portfolio",
    template: "%s | Raiyan Islam"
  },
  description:
    "Award-style modern portfolio built with Next.js, Tailwind, GSAP, Framer Motion, Three.js, and MongoDB-backed content.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3008"),
  openGraph: {
    title: "Raiyan Islam | Premium Portfolio",
    description: "Modern full-stack portfolio with premium UI/UX and motion design.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Raiyan Islam | Premium Portfolio",
    description: "Premium portfolio website with advanced motion and interactive sections."
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Preloader />
          <div className="relative min-h-screen bg-grid-fade [background-size:32px_32px]">
            <SiteHeader />
            <PageTransition>{children}</PageTransition>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
