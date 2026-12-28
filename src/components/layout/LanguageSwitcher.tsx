"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { getOppositeLocale } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface LanguageSwitcherProps {
  locale: Locale;
  className?: string;
}

export function LanguageSwitcher({ locale, className = "" }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale = getOppositeLocale(locale);
  const t = getDictionary(locale);

  // Preserve current route when switching between /en/... and /ar/...
  const segments = pathname.split("/");
  if (segments[1] === "en" || segments[1] === "ar") {
    segments[1] = targetLocale;
  } else {
    segments.splice(1, 0, targetLocale);
  }
  const targetPath = segments.join("/") || `/${targetLocale}`;

  return (
    <Link
      href={targetPath}
      hrefLang={targetLocale}
      aria-label={`Switch language to ${t.switchLanguageLabel}`}
      className={`inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#112E4B] transition-colors hover:border-[#112E4B] hover:bg-[#F5F7FA] sm:text-sm ${className}`}
    >
      <Globe className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
      <span>{t.switchLanguageLabel}</span>
    </Link>
  );
}
