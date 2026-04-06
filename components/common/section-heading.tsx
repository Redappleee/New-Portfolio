import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn("space-y-4", centered && "text-center")}>
      <span className="pill">{eyebrow}</span>
      <h2 className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className={cn("max-w-2xl", centered && "mx-auto")}>{description}</p> : null}
    </div>
  );
}
