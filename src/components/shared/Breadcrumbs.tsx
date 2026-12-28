import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Locale } from "@/types/service";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  locale: Locale;
}

export function Breadcrumbs({ items, locale }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#E5E7EB] bg-[#F5F7FA] py-3.5">
      <ol className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-2 px-5 text-xs font-medium text-[#64748B] sm:px-8 sm:text-sm lg:px-10">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {index > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 text-slate-400 ${
                    locale === "ar" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#112E4B]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#112E4B]" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
