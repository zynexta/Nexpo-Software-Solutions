import Image from "next/image";
import { Container } from "@/components/ui/Container";

interface PageBannerProps {
  label: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export function PageBanner({
  label,
  title,
  description,
  image = "/images/hero/network-hero.webp",
  imageAlt = title,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#071522] py-16 sm:py-20 lg:py-24">
      <Image
        src={image}
        alt={imageAlt}
        fill
        loading="eager"
        className="object-cover opacity-55"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#071522]/95 via-[#071522]/75 to-[#071522]/25 rtl:bg-gradient-to-l"
        aria-hidden="true"
      />
      <Container className="relative z-10">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-slate-300 uppercase">
            <span className="h-[2px] w-6 bg-[#DB192E]" aria-hidden="true" />
            <span>{label}</span>
          </div>
          <h1 className="text-banner-title font-heading font-bold text-white">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
