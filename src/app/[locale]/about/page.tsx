import type { Metadata } from "next";
import { Factory, Layers, Microscope, Shield } from "lucide-react";
import { JsonLd } from "@/components/structured-data";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
  const path = `/${raw}/about/`;
  return {
    title: dict.about.title,
    description: dict.about.subtitle,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title: dict.about.title,
      description: dict.about.subtitle,
      url: `${siteUrl}${path}`,
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);

  const manufacturerLd = {
    "@context": "https://schema.org",
    "@type": "Manufacturer",
    name: dict.meta.siteName,
    url: `${siteUrl}/${locale}/about/`,
    description: dict.about.story,
  };

  const milestones = Object.values(dict.about.milestones);

  return (
    <>
      <JsonLd data={manufacturerLd} />
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="space-y-4 text-center">
          <Badge variant="tech">Factory Direct · OEM / ODM</Badge>
          <h1 className="text-4xl font-semibold tracking-tight">
            {dict.about.title}
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            {dict.about.subtitle}
          </p>
        </header>

        <section className="mt-14 grid gap-8 lg:grid-cols-2 lg:items-start">
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <Factory className="h-8 w-8 text-primary" />
              <CardTitle>{dict.about.storyTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed text-muted-foreground">
                {dict.about.story}
              </CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <Shield className="h-8 w-8 text-primary" />
              <CardTitle>{dict.about.certsTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed text-muted-foreground">
                {dict.about.certsBody}
              </CardDescription>
              <div className="mt-4 flex flex-wrap gap-2">
                {["CE", "RoHS", "FCC", "ETL", "UKCA", "IEC 62471"].map((c) => (
                  <Badge key={c} variant="outline">
                    {c}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-14">
          <div className="flex items-center gap-3">
            <Layers className="h-7 w-7 text-primary" />
            <h2 className="text-2xl font-semibold tracking-tight">
              {dict.about.timelineTitle}
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {milestones.map((m) => (
              <Card key={m.year}>
                <CardHeader>
                  <CardTitle className="text-primary">{m.year}</CardTitle>
                  <CardDescription className="text-base text-foreground">
                    {m.text}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-14" />

        <section className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader className="flex flex-row items-center gap-3 space-y-0">
              <Microscope className="h-8 w-8 text-primary" />
              <CardTitle>{dict.about.capacityTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>{dict.about.capacity.lines}</p>
              <p>{dict.about.capacity.qc}</p>
              <p>{dict.about.capacity.rd}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{dict.about.oemTitle}</CardTitle>
              <CardDescription>{dict.about.subtitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal space-y-3 pl-5 text-sm text-muted-foreground">
                <li>{dict.about.oemSteps.s1}</li>
                <li>{dict.about.oemSteps.s2}</li>
                <li>{dict.about.oemSteps.s3}</li>
                <li>{dict.about.oemSteps.s4}</li>
                <li>{dict.about.oemSteps.s5}</li>
              </ol>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
