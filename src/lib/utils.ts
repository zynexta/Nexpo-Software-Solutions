import type { Locale } from "@/types/service";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "ar";
}

export function getOppositeLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

export function localizePath(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}
