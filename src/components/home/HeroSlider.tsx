"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { A11y, Autoplay, EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { HERO_SLIDES } from "@/data/heroSlides";
import { localizePath } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/service";

interface HeroSliderProps {
  locale: Locale;
}

const SLIDE_DURATION_MS = 4500;

const MOBILE_IMAGES: Record<number, string> = {
  0: "/images/hero/pos-cafe-mobile.webp",
  1: "/images/hero/cctv-warehouse-mobile.webp",
  2: "/images/hero/network-server-mobile.webp",
};

const MOBILE_FOCAL_POSITIONS: Record<number, string> = {
  0: "object-top md:object-center",
  1: "object-top md:object-center",
  2: "object-top md:object-center",
  3: "object-[82%_20%] md:object-center",
};

const SLIDE_GRADIENTS: Record<number, string> = {
  // Slide 01: Warm deep espresso-charcoal matching the Saudi café wood tones
  0: "bg-gradient-to-r from-[#140E0A]/88 via-[#140E0A]/52 to-transparent rtl:bg-gradient-to-l",
  // Slide 02: Deep industrial charcoal-slate matching the warehouse doors & shadows
  1: "bg-gradient-to-r from-[#0F1318]/92 via-[#0F1318]/60 to-transparent rtl:bg-gradient-to-l",
  // Slide 03: Deep enterprise navy-slate matching the cool blue server room
  2: "bg-gradient-to-r from-[#071522]/90 via-[#071522]/55 to-transparent rtl:bg-gradient-to-l",
  // Slide 04: Subtle dark slate gradient matching the corporate entrance wall
  3: "bg-gradient-to-r from-[#0F1722]/75 via-[#0F1722]/30 to-transparent rtl:bg-gradient-to-l",
};

const MOBILE_SLIDE_GRADIENTS: Record<number, string> = {
  // Slide 01: Warm deep espresso bottom-to-top gradient
  0: "bg-gradient-to-t from-[#140E0A]/90 via-[#140E0A]/50 to-transparent",
  // Slide 02: Deep industrial charcoal bottom-to-top gradient
  1: "bg-gradient-to-t from-[#0F1318]/95 via-[#0F1318]/70 to-transparent",
  // Slide 03: Deep enterprise navy bottom-to-top gradient
  2: "bg-gradient-to-t from-[#071522]/92 via-[#071522]/55 to-transparent",
  // Slide 04: Deep slate bottom-to-top gradient for biometric slide
  3: "bg-gradient-to-t from-[#0F1722]/92 via-[#0F1722]/55 to-transparent",
};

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
          const mobileImage = MOBILE_IMAGES[idx] ?? slide.image;
          const focalClass =
            MOBILE_FOCAL_POSITIONS[idx] ?? "object-top md:object-center";
          const gradientClass =
            SLIDE_GRADIENTS[idx] ??
            "bg-gradient-to-r from-[#071522]/88 via-[#071522]/50 to-transparent rtl:bg-gradient-to-l";
          const mobileGradientClass =
            MOBILE_SLIDE_GRADIENTS[idx] ??
            "bg-gradient-to-t from-[#071522]/90 via-[#071522]/50 to-transparent";

          return (
            <SwiperSlide key={slide.id}>
              <div className="relative flex min-h-[88svh] w-full items-end overflow-hidden md:h-[clamp(560px,42.5vw,780px)] md:min-h-0 md:items-center">
                {/* Full-width Background Photograph with Responsive Art Direction */}
                <div className="absolute inset-0 overflow-hidden">
                  <picture
                    className={`block h-full w-full ${
                      locale === "ar" ? "-scale-x-100" : ""
                    }`}
                  >
                    <source
                      media="(max-width: 767px)"
                      srcSet={mobileImage}
                      type="image/webp"
                    />
                    <source
                      media="(min-width: 768px)"
                      srcSet={slide.image}
                      type="image/webp"
                    />
                    <img
                      src={slide.image}
                      alt={slide.imageAlt[locale]}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      className={`h-full w-full object-cover ${focalClass} transition-transform duration-[4500ms] ease-out ${
                        isActive && !prefersReducedMotion
                          ? "scale-[1.035]"
                          : "scale-100"
                      }`}
                    />
                  </picture>
                  {/* Desktop directional gradient */}
                  <div
                    className={`hidden md:block absolute inset-0 ${gradientClass}`}
                    aria-hidden="true"
                  />
                  {/* Mobile colour-matched bottom-to-top readability gradient */}
                  <div
                    className={`absolute inset-x-0 bottom-0 h-[60%] md:hidden ${mobileGradientClass}`}
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile: Lower-section aligned | Desktop: Vertically Centered Left-Aligned */}
                <div className="relative z-10 w-full px-[22px] pb-20 pt-[44svh] md:py-0 md:ps-[7%] md:pe-6">
                  <motion.div
                    key={`${slide.id}-${isActive}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 16 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-[500px]"
                  >
                    {/* Small Label with Red Square */}
                    <motion.div
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mb-3 flex items-center gap-2.5 md:mb-4"
                    >
                      <span
                        className="h-[9px] w-[9px] shrink-0 bg-[#DB192E]"
                        aria-hidden="true"
                      />
                      <span className="font-heading text-[11px] font-semibold tracking-[2px] text-white uppercase sm:text-[12px] md:text-[13px] md:tracking-[2.2px]">
                        {slide.label[locale]}
                      </span>
                    </motion.div>

                    {/* Main Heading — Both Lines White */}
                    <motion.h1
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-heading text-[clamp(34px,9vw,44px)] font-semibold leading-[1.1] tracking-[-0.04em] text-white md:font-medium md:leading-[1.06] md:text-[clamp(42px,3.6vw,64px)] rtl:tracking-normal rtl:leading-[1.18]"
                    >
                      <span className="block">
                        {slide.headlinePrefix[locale]}
                      </span>
                      <span className="block">
                        {slide.headlineHighlight[locale]}
                      </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.18,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mt-[14px] max-w-[470px] text-[15px] font-normal leading-[1.5] text-white/95 sm:text-[16px] md:mt-4 md:text-[18px] md:leading-[1.55]"
                    >
                      {slide.description[locale]}
                    </motion.p>

                    {/* Button Group */}
                    <motion.div
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mt-5 flex flex-wrap items-center gap-4 sm:gap-5 md:mt-7 md:gap-7"
                    >
                      {/* Primary CTA: Solid Brand Red, No Shadow */}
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
                        className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[6px] bg-[#DB192E] px-[18px] text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#b81325] sm:text-[15px] md:h-[48px] md:px-5 md:text-[16px]"
                      >
                        <MessageCircle
                          className="h-[18px] w-[18px] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{slide.primaryCta.label[locale]}</span>
                      </a>

                      {/* Secondary CTA: Transparent, Thin White Underline + Northeast Arrow */}
                      <Link
                        href={localizePath(locale, slide.secondaryCta.href)}
                        className="group inline-flex items-center gap-1.5 border-b border-white/85 pb-1 text-[14px] font-medium text-white transition-colors duration-200 hover:border-white sm:text-[15px] md:text-[16px]"
                      >
                        <span>{slide.secondaryCta.label[locale]}</span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-200 ${
                            locale === "ar"
                              ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                              : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Carousel Navigation (Bottom-left on mobile to clear Floating WhatsApp; bottom-right on md+) */}
      {/* <div
        dir="ltr"
        className="absolute bottom-5 start-[22px] z-20 flex items-center gap-3.5 md:start-auto md:bottom-[7%] md:end-[4%] md:gap-4"
      >
        <span className="font-heading text-xs font-medium tracking-wider text-white/95 sm:text-sm">
          0{activeIndex + 1}
        </span> */}

        {/* Thin Horizontal Progress Indicator (33.33% / 66.66% / 100%) */}
        {/* <div className="h-[1.5px] w-16 overflow-hidden bg-white/30 sm:w-24">
          <motion.div
            initial={false}
            animate={{ scaleX: (activeIndex + 1) / HERO_SLIDES.length }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: "easeOut" }
            }
            style={{ transformOrigin: "left" }}
            className="h-full w-full bg-white"
          />
        </div> */}

        {/* <span className="font-heading text-xs font-medium tracking-wider text-white/75 sm:text-sm">
          0{HERO_SLIDES.length}
        </span> */}

        {/* Minimal White Arrows Without Borders */}
        {/* <div className="ms-1 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous slide"
            className="inline-flex h-8 w-8 items-center justify-center text-white/85 transition-transform duration-150 hover:-translate-x-0.5 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next slide"
            className="inline-flex h-8 w-8 items-center justify-center text-white/85 transition-transform duration-150 hover:translate-x-0.5 hover:text-white cursor-pointer"
          >
            <ArrowRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
          </button>
        </div> */}
      {/* </div> */}
    </section>
  );
}
