import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { localizePath } from "@/lib/utils";
import { getDictionary } from "@/translations";
import type { Locale, ServiceItem } from "@/types/service";

interface ServiceCardProps {
  service: ServiceItem;
  locale: Locale;
  variant?: "featured" | "compact";
}

export function ServiceCard({
  service,
  locale,
  variant = "compact",
}: ServiceCardProps) {
  const t = getDictionary(locale);
  const href = localizePath(locale, `/services/${service.slug}`);
  const isFeatured = variant === "featured";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#112E4B]/30 hover:shadow-[0_14px_32px_rgba(17,46,75,0.08)]">
      {/* Service Image */}
      <Link
        href={href}
        className={`relative block w-full overflow-hidden bg-[#EDF3F8] ${
          isFeatured
            ? "aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[160px]"
            : "aspect-[2/1]"
        }`}
      >
        <Image
          src={service.thumbnailImage}
          alt={service.title[locale]}
          fill
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 45vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#DB192E] transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
          aria-hidden="true"
        />
      </Link>

      {/* Card Body */}
      <div
        className={`flex flex-col ${
          isFeatured ? "p-4 sm:p-5" : "flex-1 p-3.5 sm:p-4"
        }`}
      >
        <h3
          className={`font-heading font-bold leading-snug text-[#112E4B] transition-colors group-hover:text-[#DB192E] ${
            isFeatured ? "text-lg sm:text-xl" : "text-[15px]"
          }`}
        >
          <Link href={href}>{service.title[locale]}</Link>
        </h3>

        <p
          className={`mt-1 leading-relaxed text-[#64748B] ${
            isFeatured
              ? "text-[13px] sm:text-sm"
              : "line-clamp-2 text-[12.5px]"
          }`}
        >
          {service.shortDescription[locale]}
        </p>

        {isFeatured && (
          <ul className="mt-3 space-y-1 border-t border-[#E5E7EB] pt-2.5">
            {service.highlights.slice(0, 3).map((highlight, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-xs font-medium text-[#292D35]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DB192E]"
                  aria-hidden="true"
                />
                <span>{highlight[locale]}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={isFeatured ? "mt-3.5" : "mt-auto pt-2.5"}>
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#112E4B] uppercase transition-colors group-hover:text-[#DB192E]"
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
