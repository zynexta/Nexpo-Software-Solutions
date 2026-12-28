import { Briefcase, Layers, MapPin, SlidersHorizontal } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Container } from "@/components/ui/Container";
import { getDictionary } from "@/translations";
import type { Locale } from "@/types/service";

interface WhyChooseUsProps {
  locale: Locale;
}

const ICONS = [Briefcase, Layers, MapPin, SlidersHorizontal];

export function WhyChooseUs({ locale }: WhyChooseUsProps) {
  const t = getDictionary(locale);

  return (
    <section className="section-padding relative overflow-hidden bg-[#071522] text-white">
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky-feeling Editorial Header */}
          <AnimatedSection className="lg:col-span-5">
            <SectionHeading
              label={t.whyChooseUs.label}
              heading={t.whyChooseUs.heading}
              description={t.whyChooseUs.description}
              theme="dark"
            />
          </AnimatedSection>

          {/* Right Editorial List with Thin Dividers */}
          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7">
            {t.whyChooseUs.items.map((item, index) => {
              const Icon = ICONS[index % ICONS.length];
              return (
                <AnimatedSection key={item.number} delay={index * 0.06}>
                  <div className="group flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:gap-7 sm:py-8">
                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        dir="ltr"
                        className="font-heading text-sm font-bold tracking-widest text-[#DB192E]"
                      >
                        {item.number}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors group-hover:border-[#DB192E]/60 group-hover:bg-[#DB192E]/10">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
