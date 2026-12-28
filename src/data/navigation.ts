import type { LocalizedText } from "@/types/service";

export interface NavLink {
  key: "home" | "about" | "services" | "contact";
  label: LocalizedText;
  href: string;
}

export const MAIN_NAVIGATION: NavLink[] = [
  {
    key: "home",
    label: { en: "Home", ar: "الرئيسية" },
    href: "/",
  },
  {
    key: "about",
    label: { en: "About Us", ar: "من نحن" },
    href: "/about",
  },
  {
    key: "services",
    label: { en: "Services", ar: "الخدمات" },
    href: "/services",
  },
  {
    key: "contact",
    label: { en: "Contact Us", ar: "تواصل معنا" },
    href: "/contact",
  },
];
