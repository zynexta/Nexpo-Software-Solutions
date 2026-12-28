"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, ArrowRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NexproLogo } from "@/components/shared/NexproLogo";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { getSortedServices } from "@/data/services";
import { localizePath } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const t = getDictionary(locale);
  const services = getSortedServices();

  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-20 w-full bg-white transition-shadow duration-200 ${
          scrolled
            ? "shadow-[0_4px_24px_rgba(7,21,34,0.08)] border-b border-transparent"
            : "border-b border-[#E5E7EB]"
        }`}
      >
        <Container className="flex h-full items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Left: Original NEXPRO Logo */}
          <Link
            href={localizePath(locale, "/")}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB192E]"
            aria-label={COMPANY_INFO.fullName[locale]}
          >
            <NexproLogo />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {MAIN_NAVIGATION.map((item) => {
              const href = localizePath(locale, item.href);
              const isActive =
                item.href === "/"
                  ? pathname === `/${locale}` || pathname === `/${locale}/`
                  : pathname.startsWith(href);

              if (item.key === "services") {
                return (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      aria-expanded={servicesOpen}
                      className={`relative inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#DB192E]"
                          : "text-[#112E4B] hover:text-[#DB192E]"
                      }`}
                    >
                      <span>{item.label[locale]}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                      {isActive && (
                        <motion.span
                          layoutId="header-active-indicator"
                          className="absolute inset-x-4 -bottom-[1px] h-[2px] bg-[#DB192E]"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute start-0 top-full pt-2"
                        >
                          <div className="w-80 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-xl">
                            <div className="space-y-1">
                              {services.map((srv) => {
                                const srvHref = localizePath(
                                  locale,
                                  `/services/${srv.slug}`
                                );
                                return (
                                  <Link
                                    key={srv.id}
                                    href={srvHref}
                                    onClick={() => setServicesOpen(false)}
                                    className="group flex items-start justify-between gap-3 rounded-lg p-3 transition-colors hover:bg-[#F5F7FA]"
                                  >
                                    <div>
                                      <p className="text-sm font-semibold text-[#112E4B] group-hover:text-[#DB192E]">
                                        {srv.title[locale]}
                                      </p>
                                      <p className="mt-0.5 line-clamp-2 text-xs text-[#64748B]">
                                        {srv.shortDescription[locale]}
                                      </p>
                                    </div>
                                    <ArrowRight
                                      className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:text-[#DB192E] ${
                                        locale === "ar"
                                          ? "rotate-180 group-hover:-translate-x-0.5"
                                          : "group-hover:translate-x-0.5"
                                      }`}
                                      aria-hidden="true"
                                    />
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.key}
                  href={href}
                  className={`relative px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#DB192E]"
                      : "text-[#112E4B] hover:text-[#DB192E]"
                  }`}
                >
                  <span>{item.label[locale]}</span>
                  {isActive && (
                    <motion.span
                      layoutId="header-active-indicator"
                      className="absolute inset-x-4 -bottom-[1px] h-[2px] bg-[#DB192E]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Switcher & Call Us CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LanguageSwitcher locale={locale} className="hidden md:inline-flex" />

            <a
              href={COMPANY_INFO.phoneHref}
              className="hidden items-center gap-2 rounded-lg bg-[#DB192E] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#b81325] md:inline-flex"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.header.callUs}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.header.openMenu}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#112E4B] hover:bg-[#F5F7FA] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        locale={locale}
        pathname={pathname}
      />
    </>
  );
}
