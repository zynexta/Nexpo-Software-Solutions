"use client";

import Link from "next/link";
import {
  ArrowUp,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { NexproLogo } from "@/components/shared/NexproLogo";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { getSortedServices } from "@/data/services";
import { localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = getDictionary(locale);
  const services = getSortedServices();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#071522] text-slate-300">
      <Container className="py-10 sm:py-14 lg:py-18">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Column 01: Brand */}
          <div className="col-span-2 pb-2 lg:col-span-4 lg:pb-0">
            <Link href={localizePath(locale, "/")} className="inline-block">
              <NexproLogo variant="dark" />
            </Link>
            <p className="mt-3 text-sm font-semibold text-white">
              {COMPANY_INFO.tagline[locale]}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400 sm:text-sm">
              {locale === "ar"
                ? "شركة حلول تقنية المعلومات والبرمجيات في المملكة العربية السعودية — أنظمة نقاط البيع، كاميرات المراقبة، الشبكات، وأنظمة البصمة."
                : "Saudi Arabia-based IT & Software Solutions provider delivering POS billing software, CCTV security, networking, and biometric access systems."}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#DB192E] hover:bg-[#DB192E] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#DB192E] hover:bg-[#DB192E] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 02: Quick Links (Card on mobile, open column on desktop) */}
          <div className="col-span-1 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4 lg:col-span-2 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-white uppercase sm:text-xs">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:mt-4 sm:space-y-3 sm:text-sm">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localizePath(locale, item.href)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03: Services (Card on mobile, open column on desktop) */}
          <div className="col-span-1 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4 lg:col-span-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-white uppercase sm:text-xs">
              {t.footer.services}
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:mt-4 sm:space-y-3 sm:text-sm">
              {services.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={localizePath(locale, `/services/${srv.slug}`)}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {srv.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 04: Contact (Card on mobile, open column on desktop) */}
          <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-white uppercase sm:text-xs">
              {t.footer.contact}
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs sm:mt-4 sm:space-y-3 sm:text-sm">
              <li className="flex items-center gap-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#DB192E]" aria-hidden="true" />
                  <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    locale === "ar"
                      ? "مرحباً نيكسبرو، أود الاستفسار عن خدماتكم."
                      : "Hello NEXPRO, I would like to enquire about your services."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#25D366]/20 text-[#4ade80] transition-colors hover:bg-[#25D366] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.secondaryPhoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#DB192E]" aria-hidden="true" />
                  <span dir="ltr">{COMPANY_INFO.secondaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#DB192E]" aria-hidden="true" />
                  <span dir="ltr">{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DB192E]" aria-hidden="true" />
                <span>{COMPANY_INFO.nationalAddress.formatted[locale]}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:pt-8">
          <p className="text-xs text-slate-400">{t.footer.copyright}</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
