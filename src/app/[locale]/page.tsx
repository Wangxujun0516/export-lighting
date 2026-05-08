import type { Metadata } from "next";
import { HomeView } from "@/components/home/home-view";
import { JsonLd } from "@/components/structured-data";
import { getDictionary } from "@/lib/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n-config";
import { products } from "@/lib/products";
import { siteUrl } from "@/lib/site";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw as Locale);
  const path = raw === "en" ? "/en/" : "/zh/";
  return {
    title: dict.home.heroTitle,
    description: dict.meta.siteDescription,
    openGraph: {
      title: dict.home.heroTitle,
      description: dict.home.heroSubtitle,
      url: `${siteUrl}${path}`,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const featured = products.slice(0, 4);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: dict.meta.siteName,
    url: siteUrl,
    description: dict.meta.siteDescription,
    areaServed: "Worldwide",
    knowsAbout: [
      "LED desk lamps",
      "RGB ambient lighting",
      "OEM lighting manufacturing",
    ],
  };

  const webSiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: dict.meta.siteName,
    url: `${siteUrl}/${locale}/`,
  };

  return (
    <>
      <JsonLd data={orgLd} />
      <JsonLd data={webSiteLd} />
      <HomeView locale={locale} dict={dict} featured={featured} />
    </>
  );
}
