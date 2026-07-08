import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl sm:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-medium leading-tight text-ink sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {copy && (
        <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
          {copy}
        </p>
      )}
    </div>
  );
}
