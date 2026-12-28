import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outlineLight" | "outlineDark" | "ghost";
type Size = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#DB192E] text-white hover:bg-[#b81325] shadow-sm hover:shadow-md border border-transparent",
  secondary:
    "bg-[#112E4B] text-white hover:bg-[#071522] shadow-sm hover:shadow-md border border-transparent",
  outlineLight:
    "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur-xs",
  outlineDark:
    "bg-transparent text-[#112E4B] border border-[#E5E7EB] hover:border-[#112E4B] hover:bg-[#F5F7FA]",
  ghost:
    "bg-transparent text-[#112E4B] hover:bg-[#F5F7FA] border border-transparent",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-xs font-semibold",
  md: "px-5 py-2.5 text-sm font-semibold",
  lg: "px-6 py-3.5 text-sm sm:text-base font-semibold",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB192E] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(baseClasses, variantStyles[variant], sizeStyles[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
