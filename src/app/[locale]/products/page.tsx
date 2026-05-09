import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/product-catalog";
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
  const path = `/${raw}/products/`;
  return {
    title: dict.products.title,
    description: dict.products.subtitle,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title: dict.products.title,
      description: dict.products.subtitle,
      url: `${siteUrl}${path}`,
    },
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: `${siteUrl}/${locale}/products/${p.id}/`,
      name: locale === "zh" ? p.titleZh : p.titleEn,
    })),
  };

  return (
    <>
      <JsonLd data={itemListLd} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight">
            {dict.products.title}
          </h1>
          <p className="mt-4 text-muted-foreground">{dict.products.subtitle}</p>
        </header>
        <div className="mt-12">
          <ProductCatalog locale={locale} dict={dict} products={products} />
        </div>
      </div>
    </>
  );
}
