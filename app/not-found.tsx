import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section-shell grid min-h-[60vh] place-items-center">
      <div className="glass max-w-xl space-y-5 p-10 text-center">
        <p className="pill">404</p>
        <h1 className="font-display text-4xl">Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Button asChild variant="accent">
          <Link href="/">Back Home</Link>
        </Button>
      </div>
    </section>
  );
}
