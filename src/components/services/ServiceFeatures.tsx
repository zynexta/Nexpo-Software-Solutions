import {
  Activity,
  BarChart3,
  Boxes,
  Building2,
  Cable,
  Camera,
  CheckCircle2,
  HardDrive,
  MonitorSmartphone,
  Moon,
  Network,
  Printer,
  Receipt,
  Router,
  ScanBarcode,
  Server,
  Smartphone,
  Tags,
  Video,
  Wifi,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/translations";
import type { Locale, ServiceItem } from "@/types/service";

const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  BarChart3,
  Boxes,
  Building2,
  Cable,
  Camera,
  HardDrive,
  MonitorSmartphone,
  Moon,
  Network,
  Printer,
  Receipt,
  Router,
  ScanBarcode,
  Server,
  Smartphone,
  Tags,
  Video,
  Wifi,
  Wrench,
};

interface ServiceFeaturesProps {
  service: ServiceItem;
  locale: Locale;
}

export function ServiceFeatures({ service, locale }: ServiceFeaturesProps) {
  const t = getDictionary(locale);

  return (
    <section className="section-padding bg-[#F5F7FA]">
      <Container>
        <SectionHeading
          label={t.serviceDetail.featuresLabel}
          heading={t.serviceDetail.featuresHeading}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {service.keyFeatures.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon] || CheckCircle2;
            return (
              <AnimatedSection key={index} delay={index * 0.04}>
                <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-[#112E4B]/30">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3F8] text-[#112E4B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#112E4B] sm:text-lg">
                    {feature.title[locale]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {feature.description[locale]}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
