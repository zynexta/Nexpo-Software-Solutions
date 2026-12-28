import Image from "next/image";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceFeatures } from "@/components/services/ServiceFeatures";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { PageBanner } from "@/components/shared/PageBanner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";
import type { Locale, ServiceItem } from "@/types/service";

interface ServiceDetailsProps {
  service: ServiceItem;
  locale: Locale;
}

export function ServiceDetails({ service, locale }: ServiceDetailsProps) {
  const t = getDictionary(locale);

  return (
    <>
      {/* 01. Service Hero Banner */}
      <PageBanner
        label={t.serviceDetail.servicesBreadcrumb}
        title={service.title[locale]}
        description={service.shortDescription[locale]}
        image={service.heroBannerImage}
        imageAlt={service.title[locale]}
      />

      {/* 02. Breadcrumb Navigation */}
      <Breadcrumbs
        locale={locale}
        items={[
          {
            label: t.serviceDetail.homeBreadcrumb,
            href: localizePath(locale, "/"),
          },
          {
            label: t.serviceDetail.servicesBreadcrumb,
            href: localizePath(locale, "/services"),
          },
          { label: service.title[locale] },
        ]}
      />

      {/* 03. Service Overview & Image */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-6">
              <SectionHeading
                label={t.serviceDetail.overviewLabel}
                heading={service.title[locale]}
              />
              <p className="mt-5 text-base leading-relaxed text-[#64748B] sm:text-lg">
                {service.detailedDescription[locale]}
              </p>

              <ul className="mt-7 space-y-3.5">
                {service.overviewPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DB192E]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-[#112E4B] sm:text-base">
                      {point[locale]}
                    </span>
                  </li>
                ))}
              </ul>

              {service.suitableIndustries.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {service.suitableIndustries.map((industry, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-[#E5E7EB] bg-[#F5F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#112E4B]"
                    >
                      {industry[locale]}
                    </span>
                  ))}
                </div>
              )}
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#EDF3F8] shadow-md">
                <Image
                  src={service.thumbnailImage}
                  alt={service.title[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* 04. Key Features & Hardware/Scope */}
      <ServiceFeatures service={service} locale={locale} />

      {/* 05. Related Services */}
      <RelatedServices currentSlug={service.slug} locale={locale} />

      {/* 06. WhatsApp Enquiry CTA */}
      <section className="border-t border-[#E5E7EB] bg-[#EDF3F8] py-14 sm:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-section-title font-heading font-bold text-[#112E4B]">
                {t.serviceDetail.ctaTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B] sm:text-lg">
                {t.serviceDetail.ctaDescription}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(service.whatsappMessage[locale])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#DB192E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#b81325] sm:text-base"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{t.serviceDetail.ctaWhatsapp}</span>
              </a>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#112E4B]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#112E4B] transition-colors hover:border-[#112E4B] hover:bg-[#F5F7FA] sm:text-base"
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
