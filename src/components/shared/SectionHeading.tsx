import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  heading: string;
  description?: string;
  align?: "start" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  description,
  align = "start",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] uppercase",
            isDark ? "text-slate-300" : "text-[#112E4B]"
          )}
        >
          <span className="h-[2px] w-5 bg-[#DB192E]" aria-hidden="true" />
          <span>{label}</span>
        </div>
      )}
      <h2
        className={cn(
          "text-section-title font-heading font-bold",
          isDark ? "text-white" : "text-[#111827]"
        )}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-slate-300" : "text-[#64748B]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
