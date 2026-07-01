import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-xs tracking-[0.3em] text-gold uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-4xl leading-tight text-cream text-balance md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-base leading-relaxed text-cream/60 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
