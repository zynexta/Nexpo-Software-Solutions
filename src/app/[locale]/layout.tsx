import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LocaleHtmlSync } from "@/components/layout/LocaleHtmlSync";
import { FloatingWhatsApp } from "@/components/shared/WhatsAppButton";
import { getLocalBusinessJsonLd, getOrganizationJsonLd } from "@/lib/seo";
import { isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types/service";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dir = typedLocale === "ar" ? "rtl" : "ltr";

  const orgJsonLd = getOrganizationJsonLd(typedLocale);
  const localBusinessJsonLd = getLocalBusinessJsonLd(typedLocale);

  return (
    <div lang={typedLocale} dir={dir} className="flex min-h-screen flex-col">
      <LocaleHtmlSync locale={typedLocale} dir={dir} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      <Header locale={typedLocale} />
      <main className="flex-1">{children}</main>
      <Footer locale={typedLocale} />
      <FloatingWhatsApp locale={typedLocale} />
    </div>
  );
}
