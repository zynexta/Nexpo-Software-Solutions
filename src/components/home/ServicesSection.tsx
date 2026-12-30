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
  const [primaryService, ...secondaryServices] = featuredServices;

  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#F5F7FA] py-10 sm:py-12 lg:py-14"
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
                className={`h-4 w-4 text-[#DB192E] ${locale === "ar" ? "rotate-180" : ""
                  }`}
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
        </div>

        {/* 1 Large Featured Card (Left) + 4 Compact Cards 2x2 (Right) */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-12 lg:items-stretch">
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
  );
}
