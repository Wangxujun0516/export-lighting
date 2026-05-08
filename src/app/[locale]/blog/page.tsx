import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/structured-data";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n-config";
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
  const path = `/${raw}/blog/`;
  return {
    title: dict.blog.title,
    description: dict.blog.subtitle,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title: dict.blog.title,
      description: dict.blog.subtitle,
      url: `${siteUrl}${path}`,
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const posts = Object.entries(dict.blog.posts).map(([key, value]) => ({
    key,
    ...value,
  }));

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: dict.blog.title,
    url: `${siteUrl}/${locale}/blog/`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      datePublished: p.date,
      abstract: p.excerpt,
    })),
  };

  return (
    <>
      <JsonLd data={blogLd} />
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight">{dict.blog.title}</h1>
          <p className="mt-4 text-muted-foreground">{dict.blog.subtitle}</p>
        </header>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Card key={post.key} className="flex flex-col">
              <CardHeader>
                <p className="text-xs font-medium text-muted-foreground">{post.date}</p>
                <CardTitle className="text-xl leading-snug">{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button asChild variant="outline" className="gap-2">
                  <Link href={`/${locale}/contact/`}>
                    {dict.blog.read}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
