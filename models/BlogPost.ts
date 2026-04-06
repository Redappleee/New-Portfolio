import { Schema, model, models } from "mongoose";

const BlogPostSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    coverImage: { type: String, required: true },
    tags: [{ type: String }],
    publishedAt: { type: String, required: true },
    readTime: { type: String, required: true },
    content: { type: String, required: true }
  },
  { timestamps: true }
);

export const BlogPostModel = models.BlogPost || model("BlogPost", BlogPostSchema);
