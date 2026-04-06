"use client";

import { FormEvent, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

const initialState: FormData = {
  name: "",
  email: "",
  company: "",
  message: ""
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Failed request");
      }

      setStatus("success");
      setFeedback("Message sent successfully. I will get back to you soon.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setFeedback("Something went wrong. Please try again or email directly.");
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onSubmit={submit}
      className="glass space-y-5 p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          required
          placeholder="Full Name"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
        />
        <Input
          required
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
        />
      </div>

      <Input
        placeholder="Company (Optional)"
        value={form.company}
        onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
      />

      <Textarea
        required
        placeholder="Tell me about your project"
        value={form.message}
        onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
      />

      <Button type="submit" variant="accent" size="lg" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

      {feedback ? (
        <p className={`text-sm ${status === "success" ? "text-emerald-500" : "text-rose-500"}`}>{feedback}</p>
      ) : null}
    </motion.form>
  );
}
