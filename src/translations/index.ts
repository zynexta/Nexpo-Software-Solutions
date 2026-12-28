import { ar } from "@/translations/ar";
import { en } from "@/translations/en";
import type { Locale } from "@/types/service";

export function getDictionary(locale: Locale) {
  return locale === "ar" ? ar : en;
}
