import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/products/product-gallery";
import { ProductQuoteForm } from "@/components/products/product-quote-form";
import { SpecTable } from "@/components/products/spec-table";
import { JsonLd } from "@/components/structured-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { getDictionary } from "@/lib/get-dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n-config";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";
import { siteUrl } from "@/lib/site";
import Image from "next/image";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((p) => ({ locale, slug: p.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};
  const title = raw === "zh" ? product.titleZh : product.titleEn;
  const description = raw === "zh" ? product.shortZh : product.shortEn;
  const path = `/${raw}/products/${slug}/`;
  return {
    title,
    description,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${path}`,
      images: product.images.map((url) => ({ url })),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const dict = getDictionary(locale);
  const related = getRelatedProducts(slug, 3);
  const title = locale === "zh" ? product.titleZh : product.titleEn;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    sku: product.sku,
    image: product.images,
    description:
      locale === "zh" ? product.descriptionZh : product.descriptionEn,
    brand: {
      "@type": "Brand",
      name: dict.meta.siteName,
    },
    additionalProperty: product.specs ? Object.entries(product.specs).map(([k, v]) => ({
      "@type": "PropertyValue",
      name: k,
      value: String(v),
    })) : [],
  };

  const breadcrumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dict.nav.home,
        item: `${siteUrl}/${locale}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.nav.products,
        item: `${siteUrl}/${locale}/products/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${siteUrl}/${locale}/products/${product.id}/`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbsLd} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Link href={`/${locale}/`} className="hover:text-foreground">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <Link href={`/${locale}/products/`} className="hover:text-foreground">
            {dict.nav.products}
          </Link>
          <span>/</span>
          <span className="text-foreground">{title}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <ProductGallery
              alt={title}
              images={product.images}
            />
          </div>
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">{dict.product.sku}: {product.sku}</Badge>
              {product.tags.map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
            <div>
              <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {title}
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                {locale === "zh" ? product.shortZh : product.shortEn}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <p className="text-xs uppercase text-muted-foreground">
                  {dict.products.card.from}
                </p>
                <p className="text-2xl font-semibold text-primary">
                  {product.price}
                </p>
              </div>
              <Separator orientation="vertical" className="hidden h-10 sm:block" />
              <div>
                <p className="text-xs uppercase text-muted-foreground">
                  {dict.products.card.moq}
                </p>
                <p className="text-xl font-semibold">{product.moq.toLocaleString()}+</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="quote" size="lg" className="sm:flex-1">
                <Link href={`/${locale}/contact/?sku=${encodeURIComponent(product.sku)}`}>
                  {dict.cta.wholesale}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="sm:flex-1">
                <Link href={`/${locale}/contact/`}>{dict.cta.requestQuote}</Link>
              </Button>
            </div>
            <ProductQuoteForm dict={dict} product={product} />
          </div>
        </div>

        {product.specs && (
          <section className="mt-16 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-2xl font-semibold tracking-tight">
                {dict.product.specs}
              </h2>
            </div>
            <SpecTable dict={dict} specs={product.specs} />
          </section>
        )}

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              {dict.product.description}
            </h2>
            <Tabs defaultValue={locale}>
              <TabsList>
                <TabsTrigger value="en">EN</TabsTrigger>
                <TabsTrigger value="zh">中文</TabsTrigger>
              </TabsList>
              <TabsContent value="en" className="text-muted-foreground leading-relaxed">
                {product.descriptionEn}
              </TabsContent>
              <TabsContent value="zh" className="text-muted-foreground leading-relaxed">
                {product.descriptionZh}
              </TabsContent>
            </Tabs>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              {dict.product.certifications || "Certifications"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {product.certifications.map((c) => (
                <Badge key={c} variant="outline">
                  {c}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            {dict.product.related}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Card key={p.id} className="group overflow-hidden pt-0 transition-all hover:shadow-md">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={p.image}
                    alt={locale === "zh" ? p.titleZh : p.titleEn}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="360px"
                    unoptimized
                  />
                </div>
                <CardHeader className="p-4">
                  <CardTitle className="line-clamp-1 text-base">
                    {locale === "zh" ? p.titleZh : p.titleEn}
                  </CardTitle>
                  <CardDescription className="font-medium text-primary">{p.price}</CardDescription>
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link href={`/${locale}/products/${p.id}/`}>
                      {dict.common.details}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
