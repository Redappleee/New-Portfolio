import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { ContactMessageModel } from "@/models/ContactMessage";
import { getTransporter } from "@/lib/mailer";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  message: z.string().min(20)
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const payload = contactSchema.parse(json);

    const db = await connectDB();
    if (db) {
      await ContactMessageModel.create(payload);
    }

    const transporter = getTransporter();
    if (transporter) {
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.CONTACT_RECEIVER,
        subject: `Portfolio inquiry from ${payload.name}`,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || "N/A"}\n\n${payload.message}`
      });
    }

    return NextResponse.json({ message: "Message sent successfully" }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.flatten() }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
