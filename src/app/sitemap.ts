import type { MetadataRoute } from "next";
import { getSortedServices } from "@/data/services";
import { getBaseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const services = getSortedServices();
  const now = new Date("2026-12-25T00:00:00.000Z");

  const staticPaths = ["", "/about", "/services", "/contact"];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((path) =>
    (["en", "ar"] as const).map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1.0 : 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/en${path}`,
          ar: `${baseUrl}/ar${path}`,
        },
      },
    }))
  );

  const serviceEntries: MetadataRoute.Sitemap = services.flatMap((service) =>
    (["en", "ar"] as const).map((locale) => ({
      url: `${baseUrl}/${locale}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/en/services/${service.slug}`,
          ar: `${baseUrl}/ar/services/${service.slug}`,
        },
      },
    }))
  );

  return [...staticEntries, ...serviceEntries];
}
