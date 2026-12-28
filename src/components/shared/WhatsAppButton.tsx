"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface FloatingWhatsAppProps {
  locale: Locale;
}

export function FloatingWhatsApp({ locale }: FloatingWhatsAppProps) {
  const t = getDictionary(locale);
  const message =
    locale === "ar"
      ? "مرحباً نيكسبرو، أود الاستفسار عن خدماتكم في مكة المكرمة."
      : "Hello NEXPRO, I would like to enquire about your IT and software solutions.";

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.floatingWhatsapp}
      className="group fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#1ebe5d] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#112E4B] sm:bottom-7 sm:end-7"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{t.footer.floatingWhatsapp}</span>
    </a>
  );
}
