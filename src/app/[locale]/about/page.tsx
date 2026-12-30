import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { PageBanner } from "@/components/shared/PageBanner";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { buildPageMetadata, getBaseUrl, getBreadcrumbJsonLd } from "@/lib/seo";
import { isValidLocale, localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  return buildPageMetadata({
    locale,
    path: "/about",
    title:
      locale === "ar"
        ? "من نحن | نيكسبرو لحلول تقنية المعلومات والبرمجيات - السعودية"
        : "About Us | NEXPRO IT & Software Solutions - Saudi Arabia",
    description:
      locale === "ar"
        ? "تعرف على نيكسبرو لحلول تقنية المعلومات والبرمجيات في المملكة العربية السعودية: أنظمة نقاط البيع، كاميرات المراقبة، الشبكات، وأنظمة البصمة."
        : "Learn about NEXPRO IT & Software Solutions in Saudi Arabia—POS billing software, CCTV security, office networking, and biometric access control.",
    image: "/images/about/nexpro-office.webp",
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const t = getDictionary(locale);
  const baseUrl = getBaseUrl();

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: t.serviceDetail.homeBreadcrumb, url: `${baseUrl}/${locale}` },
    { name: t.aboutPage.bannerLabel, url: `${baseUrl}/${locale}/about` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        label={t.aboutPage.bannerLabel}
        title={t.aboutPage.bannerTitle}
        description={t.aboutPage.bannerDescription}
        image="/images/industries/office.webp"
        imageAlt={t.aboutPage.bannerTitle}
      />

      <Breadcrumbs
        locale={locale}
        items={[
          {
            label: t.serviceDetail.homeBreadcrumb,
            href: localizePath(locale, "/"),
          },
          { label: t.aboutPage.bannerLabel },
        ]}
      />

      {/* Company Introduction */}
      <section className="section-padding bg-white">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <AnimatedSection className="lg:col-span-6">
              <SectionHeading
                label={t.aboutPage.introLabel}
                heading={t.aboutPage.introHeading}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
                {t.aboutPage.introParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#EDF3F8] shadow-md">
                <Image
                  src="/images/about/nexpro-office.webp"
                  alt={t.aboutPage.bannerTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      {/* Our Approach (3-card concise block) */}
      <section className="section-padding bg-[#F5F7FA]">
        <Container>
          <SectionHeading
            label={t.aboutPage.approachLabel}
            heading={t.aboutPage.approachHeading}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.aboutPage.approachSteps.map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-7">
                  <span
                    dir="ltr"
                    className="font-heading text-sm font-bold tracking-widest text-[#DB192E]"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold text-[#112E4B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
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
