import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageBanner } from "@/components/shared/PageBanner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { buildPageMetadata, getBaseUrl, getBreadcrumbJsonLd } from "@/lib/seo";
import { isValidLocale, localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  return buildPageMetadata({
    locale,
    path: "/contact",
    title:
      locale === "ar"
        ? "تواصل معنا | نيكسبرو لحلول تقنية المعلومات والبرمجيات - السعودية"
        : "Contact Us | NEXPRO IT & Software Solutions - Saudi Arabia",
    description:
      locale === "ar"
        ? "تواصل مع نيكسبرو في المملكة العربية السعودية عبر الهاتف أو واتساب أو البريد الإلكتروني للاستفسار عن حلولنا التقنية."
        : "Contact NEXPRO IT & Software Solutions in Saudi Arabia by phone, WhatsApp, or email for POS, CCTV, networking, and biometric enquiries.",
    image: "/images/industries/commercial.webp",
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = getDictionary(locale);
  const baseUrl = getBaseUrl();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t.serviceDetail.homeBreadcrumb, url: `${baseUrl}/${locale}` },
    { name: t.contactPage.bannerLabel, url: `${baseUrl}/${locale}/contact` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        label={t.contactPage.bannerLabel}
        title={t.contactPage.bannerTitle}
        description={t.contactPage.bannerDescription}
        image="/images/industries/commercial.webp"
        imageAlt={t.contactPage.bannerTitle}
      />

      <Breadcrumbs
        locale={locale}
        items={[
          {
            label: t.serviceDetail.homeBreadcrumb,
            href: localizePath(locale, "/"),
          },
          { label: t.contactPage.bannerLabel },
        ]}
      />

      {/* 1. Direct Contact Channels Strip (3-column layout) */}
      <section className="border-b border-[#E5E7EB] bg-white py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="group flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F5F7FA] p-5 transition-colors hover:border-[#112E4B] hover:bg-white">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex min-w-0 items-center gap-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#112E4B] text-white">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                    {locale === "ar" ? "الهاتف / واتساب" : "Phone / WhatsApp"}
                  </p>
                  <p dir="ltr" className="mt-0.5 truncate font-heading text-base font-bold text-[#112E4B] group-hover:text-[#DB192E]">
                    {COMPANY_INFO.phoneDisplay}
                  </p>
                </div>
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
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#16a34a] transition-colors hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            <a
              href={COMPANY_INFO.secondaryPhoneHref}
              className="group flex items-center gap-4 rounded-xl border border-[#E5E7EB] bg-[#F5F7FA] p-5 transition-colors hover:border-[#112E4B] hover:bg-white"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#112E4B] text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                  {t.contactSection.phoneLabel}
                </p>
                <p dir="ltr" className="mt-0.5 font-heading text-base font-bold text-[#112E4B] group-hover:text-[#DB192E]">
                  {COMPANY_INFO.secondaryPhoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={COMPANY_INFO.emailHref}
              className="group flex items-center gap-4 rounded-xl border border-[#E5E7EB] bg-[#F5F7FA] p-5 transition-colors hover:border-[#112E4B] hover:bg-white"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#112E4B] text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                  {t.contactSection.emailLabel}
                </p>
                <p dir="ltr" className="mt-0.5 truncate font-heading text-base font-bold text-[#112E4B] group-hover:text-[#DB192E]">
                  {COMPANY_INFO.email}
                </p>
              </div>
            </a>

            {/*
            <a
              href={COMPANY_INFO.nationalAddress.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-xl border border-[#E5E7EB] bg-[#F5F7FA] p-5 transition-colors hover:border-[#112E4B] hover:bg-white"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#112E4B] text-white">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-wider text-[#64748B] uppercase">
                  {t.contactSection.shortAddressLabel}
                </p>
                <p dir="ltr" className="mt-0.5 font-heading text-base font-bold text-[#DB192E]">
                  {COMPANY_INFO.nationalAddress.shortAddress}
                </p>
              </div>
            </a>
            */}
          </div>
        </Container>
      </section>

      {/* 2. Compact & Modern National Address + Enquiry Form */}
      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <AnimatedSection className="flex flex-col justify-between lg:col-span-5">
              <div>
                <SectionHeading
                  label={t.contactPage.addressTitle}
                  heading={t.contactSection.heading}
                  description={t.contactSection.description}
                />
              </div>

              {/* Compact Modern 2-Column National Address Card */}
              <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-xs">
                <div className="flex items-center justify-between bg-[#071522] px-5 py-3.5 text-white">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#DB192E]" aria-hidden="true" />
                    <span className="font-heading text-xs font-bold tracking-wider uppercase">
                      {t.contactSection.addressLabel}
                    </span>
                  </div>
                  <span dir="ltr" className="rounded bg-[#DB192E] px-2 py-0.5 text-[11px] font-extrabold tracking-wide">
                    {COMPANY_INFO.nationalAddress.shortAddress}
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-x-5 gap-y-3.5 p-5 text-xs sm:text-[13px]">
                  <div className="col-span-2 border-b border-[#E5E7EB] pb-3">
                    <dt className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      {locale === "ar" ? "الشارع" : "Street"}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#112E4B]">
                      {COMPANY_INFO.nationalAddress.street[locale]}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      {locale === "ar" ? "رقم المبنى" : "Building No."}
                    </dt>
                    <dd dir="ltr" className="mt-0.5 font-bold text-[#112E4B]">
                      {COMPANY_INFO.nationalAddress.buildingNumber}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      {locale === "ar" ? "الرقم الإضافي" : "Additional No."}
                    </dt>
                    <dd dir="ltr" className="mt-0.5 font-bold text-[#112E4B]">
                      {COMPANY_INFO.nationalAddress.additionalNumber}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      {locale === "ar" ? "الحي" : "District"}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#112E4B]">
                      {COMPANY_INFO.nationalAddress.district[locale]}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                      {locale === "ar" ? "الرمز البريدي" : "Postal Code"}
                    </dt>
                    <dd dir="ltr" className="mt-0.5 font-bold text-[#112E4B]">
                      {COMPANY_INFO.nationalAddress.postalCode}
                    </dd>
                  </div>

                  <div className="col-span-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3">
                    <div>
                      <dt className="text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                        {locale === "ar" ? "المدينة" : "City"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#112E4B]">
                        {COMPANY_INFO.nationalAddress.city[locale]},{" "}
                        {COMPANY_INFO.nationalAddress.country[locale]}
                      </dd>
                    </div>

                    <a
                      href={COMPANY_INFO.nationalAddress.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F5F7FA] px-3 py-2 text-xs font-bold text-[#112E4B] transition-colors hover:border-[#112E4B] hover:bg-white"
                    >
                      <span>{t.contactSection.viewOnMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#DB192E]" aria-hidden="true" />
                    </a>
                  </div>
                </dl>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08} className="lg:col-span-7">
              <ContactForm locale={locale} compact />
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </>
  );
}
