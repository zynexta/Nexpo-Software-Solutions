import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { PageBanner } from "@/components/shared/PageBanner";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { getSortedServices } from "@/data/services";
import { buildPageMetadata, getBaseUrl, getBreadcrumbJsonLd } from "@/lib/seo";
import { isValidLocale, localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";

interface ServicesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  return buildPageMetadata({
    locale,
    path: "/services",
    title:
      locale === "ar"
        ? "خدماتنا | أنظمة نقاط البيع، كاميرات المراقبة، الشبكات، والبصمة في السعودية"
        : "Services | POS Billing, CCTV, Networking & Biometrics in Saudi Arabia",
    description:
      locale === "ar"
        ? "استكشف خدمات نيكسبرو في المملكة العربية السعودية: أنظمة نقاط البيع والفوترة، كاميرات المراقبة، شبكات المكاتب، أنظمة البصمة، والدعم الفني."
        : "Explore NEXPRO IT services in Saudi Arabia: POS billing software, CCTV installation & support, office LAN networking, biometric access, and IT support.",
    image: "/images/hero/network-hero.webp",
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = getDictionary(locale);
  const services = getSortedServices();
  const [primaryService, ...secondaryServices] = services;
  const baseUrl = getBaseUrl();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t.serviceDetail.homeBreadcrumb, url: `${baseUrl}/${locale}` },
    {
      name: t.serviceDetail.servicesBreadcrumb,
      url: `${baseUrl}/${locale}/services`,
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        label={t.servicesPage.bannerLabel}
        title={t.servicesPage.bannerTitle}
        description={t.servicesPage.bannerDescription}
        image="/images/hero/network-hero.webp"
        imageAlt={t.servicesPage.bannerTitle}
      />

      <Breadcrumbs
        locale={locale}
        items={[
          {
            label: t.serviceDetail.homeBreadcrumb,
            href: localizePath(locale, "/"),
          },
          { label: t.serviceDetail.servicesBreadcrumb },
        ]}
      />

      <section className="bg-[#F5F7FA] py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-12 lg:items-stretch">
            {primaryService && (
              <AnimatedSection className="h-full lg:col-span-5">
                <ServiceCard
                  service={primaryService}
                  locale={locale}
                  variant="featured"
                />
              </AnimatedSection>
            )}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
              {secondaryServices.map((service, index) => (
                <AnimatedSection
                  key={service.id}
                  delay={(index + 1) * 0.05}
                  className="h-full"
                >
                  <ServiceCard
                    service={service}
                    locale={locale}
                    variant="compact"
                  />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Simple Direct CTA */}
      <section className="border-t border-[#E5E7EB] bg-[#EDF3F8] py-14 sm:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-section-title font-heading font-bold text-[#112E4B]">
                {t.contactSection.heading}
              </h2>
              <p className="mt-2.5 text-base text-[#64748B] sm:text-lg">
                {t.contactSection.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(
                  locale === "ar"
                    ? "مرحباً نيكسبرو، أود الاستفسار عن خدماتكم."
                    : "Hello NEXPRO, I would like to enquire about your services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#DB192E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b81325]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{t.serviceDetail.ctaWhatsapp}</span>
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[#112E4B]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#112E4B] transition-colors hover:border-[#112E4B] hover:bg-[#F5F7FA]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
