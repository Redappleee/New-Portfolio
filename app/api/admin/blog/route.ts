import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { isAdminRequest } from "@/lib/admin";
import { BlogPostModel } from "@/models/BlogPost";

const schema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  excerpt: z.string().min(20),
  coverImage: z.string().url(),
  tags: z.array(z.string()).default([]),
  publishedAt: z.string(),
  readTime: z.string(),
  content: z.string().min(80)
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

  const created = await BlogPostModel.create(payload);
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(request: Request) {
  if (!isAdminRequest(request.headers.get("authorization"))) {
    return unauthorized();
  }

  const payload = schema.parse(await request.json());
  await connectDB();

  const updated = await BlogPostModel.findOneAndUpdate({ slug: payload.slug }, payload, {
    new: true,
    upsert: true
  });

  return NextResponse.json(updated, { status: 200 });
}
