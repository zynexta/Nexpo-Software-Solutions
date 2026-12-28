import { ServiceCard } from "@/components/services/ServiceCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { getRelatedServices } from "@/data/services";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface RelatedServicesProps {
  currentSlug: string;
  locale: Locale;
}

export function RelatedServices({ currentSlug, locale }: RelatedServicesProps) {
  const t = getDictionary(locale);
  const related = getRelatedServices(currentSlug);

  if (!related.length) return null;

  return (
    <section className="section-padding bg-white">
      <Container>
        <SectionHeading
          label={t.serviceDetail.relatedLabel}
          heading={t.serviceDetail.relatedHeading}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((srv) => (
            <ServiceCard key={srv.id} service={srv} locale={locale} />
          ))}
        </div>
      </Container>
    </section>
  );
}
