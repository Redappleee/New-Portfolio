import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin"
};

export default function AdminPage() {
  return (
    <section className="section-shell">
      <div className="glass space-y-4 p-8">
        <div className="inline-flex rounded-full border border-border p-3">
          <ShieldCheck className="h-5 w-5 text-accent" />
        </div>
        <h1 className="font-display text-3xl">Admin API Ready</h1>
        <p>
          This project includes protected admin API routes for creating and updating portfolio content via
          `Authorization: Bearer ADMIN_SECRET`.
        </p>
      </div>
    </section>
  );
}
