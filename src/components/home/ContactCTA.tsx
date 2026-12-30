import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { ContactForm } from "@/components/shared/ContactForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { COMPANY_INFO } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface ContactCTAProps {
  locale: Locale;
  defaultServiceSlug?: string;
}

export function ContactCTA({ locale, defaultServiceSlug }: ContactCTAProps) {
  const t = getDictionary(locale);

  return (
    <section className="bg-[#EDF3F8] py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Compact Contact Summary */}
          <AnimatedSection className="lg:col-span-5">
            <SectionHeading
              label={t.contactSection.label}
              heading={t.contactSection.heading}
              description={t.contactSection.description}
            />

            <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white divide-y divide-[#E5E7EB]">
              <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse">
                <div className="flex items-center justify-between gap-2 p-3.5 transition-colors hover:bg-[#F5F7FA]">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3F8] text-[#112E4B]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                        {locale === "ar" ? "الهاتف / واتساب" : "Phone / WhatsApp"}
                      </p>
                      <p dir="ltr" className="truncate font-heading text-sm font-bold text-[#112E4B]">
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
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#16a34a] transition-colors hover:bg-[#25D366] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <a
                  href={COMPANY_INFO.secondaryPhoneHref}
                  className="flex items-center gap-3 p-3.5 transition-colors hover:bg-[#F5F7FA]"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3F8] text-[#112E4B]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                      {t.contactSection.phoneLabel}
                    </p>
                    <p dir="ltr" className="truncate font-heading text-sm font-bold text-[#112E4B]">
                      {COMPANY_INFO.secondaryPhoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-3 p-3.5 transition-colors hover:bg-[#F5F7FA]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3F8] text-[#112E4B]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                    {t.contactSection.emailLabel}
                  </p>
                  <p dir="ltr" className="truncate font-heading text-sm font-bold text-[#112E4B]">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start justify-between gap-3 p-3.5">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF3F8] text-[#112E4B]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
                      {t.contactSection.addressLabel} ·{" "}
                      <span dir="ltr" className="text-[#DB192E]">
                        {COMPANY_INFO.nationalAddress.shortAddress}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                      {COMPANY_INFO.nationalAddress.formatted[locale]}
                    </p>
                  </div>
                </div>
                <a
                  href={COMPANY_INFO.nationalAddress.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contactSection.viewOnMaps}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#112E4B] transition-colors hover:border-[#112E4B] hover:bg-[#F5F7FA]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Compact Enquiry Form */}
          <AnimatedSection delay={0.08} className="lg:col-span-7">
            <ContactForm
              locale={locale}
              defaultServiceSlug={defaultServiceSlug}
              compact
            />
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
