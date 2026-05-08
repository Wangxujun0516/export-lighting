import type { Metadata } from "next";
import { Suspense } from "react";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  const path = `/${raw}/contact/`;
  return {
    title: dict.contact.title,
    description: dict.contact.subtitle,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      title: dict.contact.title,
      description: dict.contact.subtitle,
      url: `${siteUrl}${path}`,
    },
  };
}

function FormFallback() {
  return (
    <div className="h-96 animate-pulse rounded-xl border bg-muted/40" aria-hidden />
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const whatsapp = "https://wa.me/8613800138000";

  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: dict.contact.title,
    url: `${siteUrl}/${locale}/contact/`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "export@exportlighting.example",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Chinese"],
    },
  };

  return (
    <>
      <JsonLd data={contactLd} />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight">
            {dict.contact.title}
          </h1>
          <p className="mt-4 text-muted-foreground">{dict.contact.subtitle}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {dict.contact.multiSkuHint}
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <MessageCircle className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{dict.contact.whatsapp}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardDescription>
                  +86 138 0013 8000 · Mon–Sat CST
                </CardDescription>
                <Button asChild variant="quote" className="w-full">
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp chat
                  </a>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <Mail className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{dict.contact.email}</CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  className="text-primary underline"
                  href="mailto:export@exportlighting.example"
                >
                  export@exportlighting.example
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <MapPin className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{dict.contact.address}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{dict.contact.addressValue}</CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <Clock className="h-6 w-6 text-primary" />
                <CardTitle className="text-lg">{dict.contact.hours}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{dict.contact.hoursValue}</CardDescription>
              </CardContent>
            </Card>
          </div>
          <Suspense fallback={<FormFallback />}>
            <ContactForm dict={dict} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
