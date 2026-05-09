import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n-config";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const staticSegments = ["products", "about", "contact", "blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${siteUrl}/${locale}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    });

    for (const seg of staticSegments) {
      entries.push({
        url: `${siteUrl}/${locale}/${seg}/`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const p of products) {
      entries.push({
        url: `${siteUrl}/${locale}/products/${p.id}/`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
