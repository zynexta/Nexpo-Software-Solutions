import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";
import type { Locale, ServiceItem } from "@/types/service";

export function getBaseUrl(): string {
  return COMPANY_INFO.siteUrl.replace(/\/+$/, "");
}

export function buildCanonicalUrl(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const suffix = clean === "/" ? "" : clean;
  return `${getBaseUrl()}/${locale}${suffix}`;
}

export function buildAlternates(locale: Locale, path = "") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const suffix = clean === "/" ? "" : clean;
  const base = getBaseUrl();

  return {
    canonical: `${base}/${locale}${suffix}`,
    languages: {
      en: `${base}/en${suffix}`,
      ar: `${base}/ar${suffix}`,
      "x-default": `${base}/en${suffix}`,
    },
  };
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/hero/pos-hero-classic.webp",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = buildCanonicalUrl(locale, path);

  return {
    title,
    description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      url,
      siteName: COMPANY_INFO.fullName[locale],
      title,
      description,
      images: [
        {
          url: `${getBaseUrl()}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${getBaseUrl()}${image}`],
    },
  };
}

export function getOrganizationJsonLd(locale: Locale) {
  const base = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.fullName[locale],
    alternateName: COMPANY_INFO.name,
    url: `${base}/${locale}`,
    logo: `${base}/images/logo/nexpro-icon.svg`,
    email: COMPANY_INFO.email,
    telephone: COMPANY_INFO.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY_INFO.nationalAddress.buildingNumber} ${COMPANY_INFO.nationalAddress.street.en}, ${COMPANY_INFO.nationalAddress.district.en}`,
      addressLocality: COMPANY_INFO.nationalAddress.city.en,
      postalCode: COMPANY_INFO.nationalAddress.postalCode,
      addressCountry: "SA",
    },
  };
}

export function getLocalBusinessJsonLd(locale: Locale) {
  const base = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY_INFO.fullName[locale],
    description:
      locale === "ar"
        ? "شركة حلول تقنية المعلومات والبرمجيات في مكة المكرمة: أنظمة نقاط البيع، كاميرات المراقبة، وحلول الشبكات."
        : "IT & Software Solutions provider in Makkah, Saudi Arabia offering POS billing software, CCTV security systems, and networking solutions.",
    url: `${base}/${locale}`,
    image: `${base}/images/hero/pos-hero-classic.webp`,
    telephone: "+966535800158",
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3086 Prince Fawaz Ibn Saud Ibn Farhan St, Ar Rusayfah",
      addressLocality: "Makkah",
      postalCode: "24232",
      addressCountry: "SA",
    },
    areaServed: {
      "@type": "City",
      name: "Makkah",
    },
  };
}

export function getServiceJsonLd(service: ServiceItem, locale: Locale) {
  const base = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title[locale],
    description: service.seoDescription[locale],
    provider: {
      "@type": "LocalBusiness",
      name: COMPANY_INFO.fullName[locale],
      telephone: "+966535800158",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Makkah",
        addressCountry: "SA",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Makkah",
    },
    url: `${base}/${locale}/services/${service.slug}`,
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
