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
        ? "نيكسبرو لحلول تقنية المعلومات والبرمجيات | شريكك التقني المتكامل في السعودية"
        : "NEXPRO IT & Software Solutions | Your Complete IT Partner in Saudi Arabia",
    description:
      locale === "ar"
        ? "شركة حلول تقنية في المملكة العربية السعودية تقدم أنظمة نقاط البيع، كاميرات المراقبة، شبكات المكاتب، أنظمة البصمة، والدعم الفني."
        : "Saudi Arabia-based IT & Software Solutions provider offering POS billing software, CCTV installation & support, office LAN networking, and biometric access control.",
    image: "/images/hero/pos-cafe.webp",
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
