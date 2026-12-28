import { cn } from "@/lib/utils";

interface NexproLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Original NEXPRO IT & Software Solutions brand logo.
 * Preserves the exact circular N emblem, grey/red NEXPRO wordmark, and navy/light subtitle.
 */
export function NexproLogo({ variant = "light", className }: NexproLogoProps) {
  const isDarkBg = variant === "dark";

  return (
    <span
      dir="ltr"
      className={cn("inline-flex items-center gap-2.5 sm:gap-3 select-none", className)}
    >
      {/* Circular N Emblem */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 120"
        fill="none"
        className="h-8 w-8 shrink-0 sm:h-11 sm:w-11"
        aria-hidden="true"
      >
        {/* Left Navy Arc */}
        <path
          d="M56 10C30.595 10 10 30.595 10 56C10 78.898 26.736 97.893 48.667 101.415V88.148C33.765 84.85 22.667 71.714 22.667 56C22.667 37.59 37.59 22.667 56 22.667V10Z"
          fill={isDarkBg ? "#E2E8F0" : "#112E4B"}
        />
        {/* Left N Vertical Stem */}
        <path
          d="M40 36H50V88H40V36Z"
          fill={isDarkBg ? "#E2E8F0" : "#112E4B"}
        />
        {/* Right Grey Arc */}
        <path
          d="M64 10V22.667C82.41 22.667 97.333 37.59 97.333 56C97.333 74.41 82.41 89.333 64 89.333V102C89.405 102 110 81.405 110 56C110 30.595 89.405 10 64 10Z"
          fill={isDarkBg ? "#94A3B8" : "#5D6168"}
        />
        {/* Red N Diagonal & Right Stem */}
        <path d="M50 36L72 68.5V36H82V84H72L50 51.5V36Z" fill="#DB192E" />
      </svg>

      {/* Wordmark & Subtitle */}
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[17px] font-extrabold tracking-[0.04em] sm:text-[23px]">
          <span className={isDarkBg ? "text-slate-200" : "text-[#5D6168]"}>
            NEX
          </span>
          <span className="text-[#DB192E]">PRO</span>
        </span>
        <span
          className={cn(
            "mt-0.5 text-[7.5px] font-bold tracking-[0.11em] uppercase sm:mt-1 sm:text-[9px] sm:tracking-[0.16em]",
            isDarkBg ? "text-slate-300" : "text-[#112E4B]"
          )}
        >
          IT &amp; SOFTWARE SOLUTIONS
        </span>
      </span>
    </span>
  );
}
