"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Container } from "@/components/ui/Container";
import { HERO_SLIDES } from "@/data/heroSlides";
import { localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/service";

interface HeroSliderProps {
  locale: Locale;
}

const SLIDE_DURATION_MS = 3700;

export function HeroSlider({ locale }: HeroSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-label="Featured IT Solutions"
      className="relative w-full overflow-hidden bg-[#071522] text-white"
      onMouseEnter={() => {
        swiperRef.current?.autoplay?.pause();
      }}
      onMouseLeave={() => {
        swiperRef.current?.autoplay?.resume();
      }}
    >
      <Swiper
        modules={[Autoplay, EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={850}
        loop
        keyboard={{ enabled: true }}
        autoplay={
          prefersReducedMotion
            ? false
            : {
                delay: SLIDE_DURATION_MS,
                disableOnInteraction: false,
              }
        }
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="w-full"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const primaryHref =
            slide.primaryCta.type === "whatsapp"
              ? buildWhatsAppUrl(
                  slide.primaryCta.whatsappMessage?.[locale] || ""
                )
              : localizePath(locale, "/contact");

          return (
            <SwiperSlide key={slide.id}>
              <div className="relative flex flex-col bg-[#071522] md:h-[calc(100svh-5rem)] md:min-h-[600px] md:flex-row md:items-center md:py-16">
                {/* Mobile: Dedicated clean image block on top (no text overlap) | Desktop: Full-bleed background */}
                <div className="relative h-[260px] w-full shrink-0 overflow-hidden sm:h-[320px] md:absolute md:inset-0 md:h-full">
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt[locale]}
                    fill
                    loading="eager"
                    sizes="100vw"
                    className={`object-cover object-[75%_center] md:object-center transition-transform duration-[3500ms] ease-out ${
                      isActive && !prefersReducedMotion
                        ? "scale-105"
                        : "scale-100"
                    } ${locale === "ar" ? "-scale-x-100" : ""}`}
                  />
                  {/* Mobile subtle bottom fade into #071522 | Desktop directional gradient */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#071522] via-transparent to-transparent md:bg-gradient-to-r md:from-[#071522]/95 md:via-[#071522]/65 md:to-transparent rtl:md:bg-gradient-to-l"
                    aria-hidden="true"
                  />
                  <div
                    className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#071522]/80 via-transparent to-[#071522]/25"
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile: Clean text block below image | Desktop: Left-Aligned overlay content */}
                <Container className="relative z-10 pt-5 pb-12 sm:pt-7 sm:pb-14 md:py-0">
                  <motion.div
                    key={`${slide.id}-${isActive}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-lg lg:max-w-[560px]"
                  >
                    <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-slate-300 uppercase sm:mb-4 sm:gap-2.5 sm:text-xs sm:tracking-[0.18em]">
                      <span
                        className="h-[2px] w-5 bg-[#DB192E] sm:w-6"
                        aria-hidden="true"
                      />
                      <span>{slide.label[locale]}</span>
                    </div>

                    <h1 className="text-hero-title font-heading font-extrabold text-white">
                      <span className="block">{slide.headlinePrefix[locale]}</span>
                      <span className="block text-[#DB192E]">
                        {slide.headlineHighlight[locale]}
                      </span>
                    </h1>

                    <p className="mt-3.5 max-w-md text-sm leading-relaxed text-slate-200 sm:mt-5 sm:max-w-lg sm:text-lg">
                      {slide.description[locale]}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
                      <a
                        href={primaryHref}
                        target={
                          slide.primaryCta.type === "whatsapp"
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          slide.primaryCta.type === "whatsapp"
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#DB192E] px-4 py-3 text-xs font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#b81325] hover:shadow-lg sm:px-6 sm:py-3.5 sm:text-base"
                      >
                        <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                        <span>{slide.primaryCta.label[locale]}</span>
                      </a>

                      <Link
                        href={localizePath(locale, slide.secondaryCta.href)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:border-white/50 hover:bg-white/20 sm:px-6 sm:py-3.5 sm:text-base"
                      >
                        <span>{slide.secondaryCta.label[locale]}</span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                            locale === "ar" ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </motion.div>
                </Container>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
