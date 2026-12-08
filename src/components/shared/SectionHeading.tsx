import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>}
      <h2 className="text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-primary sm:text-5xl">{title}</h2>
      {description && <p className="mt-5 text-pretty text-lg leading-8 text-muted-foreground">{description}</p>}
    </div>
  );
}
