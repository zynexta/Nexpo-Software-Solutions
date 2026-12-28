import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { buildPageMetadata } from "@/lib/seo";
import { isValidLocale } from "@/lib/utils";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  return buildPageMetadata({
    locale,
    path: "",
    title:
      locale === "ar"
        ? "نيكسبرو لحلول تقنية المعلومات والبرمجيات | شريكك التقني المتكامل في مكة"
        : "NEXPRO IT & Software Solutions | Your Complete IT Partner in Makkah",
    description:
      locale === "ar"
        ? "شركة حلول تقنية في مكة المكرمة تقدم أنظمة نقاط البيع والفوترة، كاميرات المراقبة الأمنية، وحلول الشبكات للشركات."
        : "Makkah-based IT & Software Solutions provider offering POS billing software, CCTV installation & support, and office LAN networking solutions.",
    image: "/images/hero/pos-hero-classic.webp",
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <>
      <HeroSlider locale={locale} />
      <ServicesSection locale={locale} />
      <AboutSection locale={locale} />
      <WhyChooseUs locale={locale} />
      <ContactCTA locale={locale} />
    </>
  );
}
