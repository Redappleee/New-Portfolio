import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin";
import { ProjectModel } from "@/models/Project";

const schema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  summary: z.string().min(10),
  description: z.string().min(10),
  category: z.enum(["web", "app", "branding"]),
  coverImage: z.string().url(),
  tags: z.array(z.string()).default([]),
  githubUrl: z.string().url(),
  liveUrl: z.string().url(),
  featured: z.boolean().default(false),
  year: z.string().min(4),
  gallery: z.array(z.string().url()).default([])
});

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(request: Request) {
  if (!isAdminRequest(request.headers.get("authorization"))) {
    return unauthorized();
  }

  const payload = schema.parse(await request.json());

  await connectDB();
  const created = await ProjectModel.create(payload);
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(request: Request) {
  if (!isAdminRequest(request.headers.get("authorization"))) {
    return unauthorized();
  }

  const payload = schema.parse(await request.json());

  await connectDB();
  const updated = await ProjectModel.findOneAndUpdate({ slug: payload.slug }, payload, {
    new: true,
    upsert: true
  });

  return NextResponse.json(updated, { status: 200 });
}
