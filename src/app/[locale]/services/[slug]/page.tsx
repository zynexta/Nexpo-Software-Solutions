import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { getServiceBySlug, getSortedServices } from "@/data/services";
import {
  buildPageMetadata,
  getBaseUrl,
  getBreadcrumbJsonLd,
  getServiceJsonLd,
} from "@/lib/seo";
import { isValidLocale } from "@/lib/utils";
import { getDictionary } from "@/translations";

interface ServiceDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const services = getSortedServices();
  return (["en", "ar"] as const).flatMap((locale) =>
    services.map((service) => ({
      locale,
      slug: service.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};

  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: service.seoTitle[locale],
    description: service.seoDescription[locale],
    image: service.heroBannerImage,
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const t = getDictionary(locale);
  const baseUrl = getBaseUrl();

  const serviceJsonLd = getServiceJsonLd(service, locale);
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t.serviceDetail.homeBreadcrumb, url: `${baseUrl}/${locale}` },
    {
      name: t.serviceDetail.servicesBreadcrumb,
      url: `${baseUrl}/${locale}/services`,
    },
    {
      name: service.title[locale],
      url: `${baseUrl}/${locale}/services/${service.slug}`,
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ServiceDetails service={service} locale={locale} />
    </>
  );
}
