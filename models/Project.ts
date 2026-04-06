import { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ["web", "app", "branding"], required: true },
    coverImage: { type: String, required: true },
    tags: [{ type: String }],
    githubUrl: { type: String, required: true },
    liveUrl: { type: String, required: true },
    featured: { type: Boolean, default: false },
    year: { type: String, required: true },
    gallery: [{ type: String }]
  },
  { timestamps: true }
);

export const ProjectModel = models.Project || model("Project", ProjectSchema);
