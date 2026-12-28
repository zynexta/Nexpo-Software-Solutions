import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { localizePath } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale, ServiceItem } from "@/types/service";

interface ServiceCardProps {
  service: ServiceItem;
  locale: Locale;
}

export function ServiceCard({ service, locale }: ServiceCardProps) {
  const t = getDictionary(locale);
  const href = localizePath(locale, `/services/${service.slug}`);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#112E4B]/30 hover:shadow-[0_14px_32px_rgba(17,46,75,0.08)]">
      {/* Compact Modern Service Image */}
      <Link
        href={href}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#EDF3F8]"
      >
        <Image
          src={service.thumbnailImage}
          alt={service.title[locale]}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#DB192E] transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
          aria-hidden="true"
        />
      </Link>

      {/* Compact Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-[17px] font-bold leading-snug text-[#112E4B] transition-colors group-hover:text-[#DB192E]">
          <Link href={href}>{service.title[locale]}</Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#64748B]">
          {service.shortDescription[locale]}
        </p>

        {/* Compact Highlights */}
        <ul className="mt-4 space-y-1.5 border-t border-[#E5E7EB] pt-3.5">
          {service.highlights.slice(0, 3).map((highlight, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-xs font-medium text-[#292D35]"
            >
              <Check
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DB192E]"
                aria-hidden="true"
              />
              <span className="line-clamp-1">{highlight[locale]}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#112E4B] uppercase transition-colors group-hover:text-[#DB192E]"
          >
            <span>{t.servicesSection.exploreService}</span>
            <ArrowRight
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                locale === "ar"
                  ? "rotate-180 group-hover:-translate-x-1"
                  : "group-hover:translate-x-1"
              }`}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
