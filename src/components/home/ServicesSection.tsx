import { ArrowRight } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getFeaturedServices } from "@/data/services";
import { localizePath } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface ServicesSectionProps {
  locale: Locale;
}

export function ServicesSection({ locale }: ServicesSectionProps) {
  const t = getDictionary(locale);
  const featuredServices = getFeaturedServices();

  return (
    <section
      id="services"
      className="section-padding scroll-mt-20 bg-[#F5F7FA]"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            label={t.servicesSection.label}
            heading={t.servicesSection.heading}
            description={t.servicesSection.description}
          />
          <div className="shrink-0">
            <ButtonLink
              href={localizePath(locale, "/services")}
              variant="outlineDark"
              size="md"
            >
              <span>{t.servicesSection.viewAll}</span>
              <ArrowRight
                className={`h-4 w-4 text-[#DB192E] ${
                  locale === "ar" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, index) => (
            <AnimatedSection key={service.id} delay={index * 0.06}>
              <ServiceCard service={service} locale={locale} />
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
