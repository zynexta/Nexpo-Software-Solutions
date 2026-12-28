import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { localizePath } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface AboutSectionProps {
  locale: Locale;
}

export function AboutSection({ locale }: AboutSectionProps) {
  const t = getDictionary(locale);

  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Commercial Technology Photography */}
          <AnimatedSection className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#EDF3F8] shadow-[0_20px_50px_rgba(17,46,75,0.1)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about/nexpro-about-studio.webp"
                  alt={
                    locale === "ar"
                      ? "مجموعة حلول نيكسبرو التقنية من نقاط البيع وكاميرات المراقبة وأجهزة الشبكات"
                      : "NEXPRO IT & Software Solutions showcase featuring POS terminal, CCTV camera, and enterprise network switch"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div
                className="absolute bottom-0 start-0 h-1.5 w-28 bg-[#DB192E]"
                aria-hidden="true"
              />
            </div>
          </AnimatedSection>

          {/* Right: Editorial Content */}
          <AnimatedSection delay={0.1} className="lg:col-span-6">
            <SectionHeading
              label={t.aboutSection.label}
              heading={t.aboutSection.heading}
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              {t.aboutSection.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink
                href={localizePath(locale, "/about")}
                variant="secondary"
                size="lg"
              >
                <span>{t.aboutSection.cta}</span>
                <ArrowRight
                  className={`h-4 w-4 ${locale === "ar" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
