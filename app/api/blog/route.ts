import { NextResponse } from "next/server";
import { getBlogPosts } from "@/lib/repository";

export async function GET() {
  const posts = await getBlogPosts();
  return NextResponse.json(posts, { status: 200 });
}
