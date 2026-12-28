"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, X, ChevronRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { NexproLogo } from "@/components/shared/NexproLogo";
import { COMPANY_INFO } from "@/data/company";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { getSortedServices } from "@/data/services";
import { localizePath } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  pathname: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  locale,
  pathname,
}: MobileMenuProps) {
  const t = getDictionary(locale);
  const services = getSortedServices();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#071522]/60 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: locale === "ar" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: locale === "ar" ? "-100%" : "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 end-0 z-50 flex w-full max-w-sm flex-col bg-white shadow-2xl lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#E5E7EB] px-5">
              <Link href={localizePath(locale, "/")} onClick={onClose}>
                <NexproLogo />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.header.closeMenu}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#112E4B] hover:bg-[#F5F7FA]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {MAIN_NAVIGATION.map((item) => {
                  const href = localizePath(locale, item.href);
                  const isActive =
                    item.href === "/"
                      ? pathname === `/${locale}` || pathname === `/${locale}/`
                      : pathname.startsWith(href);

                  return (
                    <li key={item.key}>
                      {item.key === "services" ? (
                        <div
                          className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-semibold ${
                            isActive ? "bg-[#EDF3F8] text-[#DB192E]" : "text-[#112E4B]"
                          }`}
                        >
                          <span>{item.label[locale]}</span>
                        </div>
                      ) : (
                        <Link
                          href={href}
                          onClick={onClose}
                          className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-base font-semibold transition-colors ${
                            isActive
                              ? "bg-[#EDF3F8] text-[#DB192E]"
                              : "text-[#112E4B] hover:bg-[#F5F7FA]"
                          }`}
                        >
                          <span>{item.label[locale]}</span>
                          <ChevronRight
                            className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`}
                            aria-hidden="true"
                          />
                        </Link>
                      )}

                      {item.key === "services" && (
                        <ul className="mt-1 space-y-1 border-s-2 border-[#E5E7EB] ms-4 ps-3">
                          {services.map((srv) => {
                            const srvHref = localizePath(
                              locale,
                              `/services/${srv.slug}`
                            );
                            const isSrvActive = pathname === srvHref;
                            return (
                              <li key={srv.id}>
                                <Link
                                  href={srvHref}
                                  onClick={onClose}
                                  className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                                    isSrvActive
                                      ? "font-semibold text-[#DB192E]"
                                      : "text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#112E4B]"
                                  }`}
                                >
                                  {srv.title[locale]}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-[#E5E7EB] bg-[#F5F7FA] p-5">
              <div className="flex items-center justify-between">
                <LanguageSwitcher locale={locale} className="w-full justify-center" />
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#DB192E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b81325]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.header.callUs}</span>
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
