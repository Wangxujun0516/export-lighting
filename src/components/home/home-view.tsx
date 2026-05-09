"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Factory,
  Globe2,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/lib/i18n-config";
import type { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 * i, duration: 0.45, ease: "easeOut" },
  }),
};

export function HomeView({
  locale,
  dict,
  featured,
}: {
  locale: Locale;
  dict: Dictionary;
  featured: Product[];
}) {
  const base = `/${locale}`;
  const scenes = [
    {
      key: "homeOffice" as const,
      img: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=900&q=80",
    },
    {
      key: "gaming" as const,
      img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80",
    },
    {
      key: "reading" as const,
      img: "https://images.unsplash.com/photo-1516979187457-6379904d9334?w=900&q=80",
    },
    {
      key: "workshop" as const,
      img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=80",
    },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.22),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            <Badge variant="tech" className="uppercase tracking-wider">
              {dict.home.heroBadge}
            </Badge>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {dict.home.heroTitle}
            </h1>
            <p className="max-w-xl text-pretty text-lg text-muted-foreground">
              {dict.home.heroSubtitle}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="quote" size="xl">
                <Link href={`${base}/contact/`}>{dict.cta.quote}</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={`${base}/products/`} className="gap-2">
                  {dict.nav.products}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              {(["countries", "lines", "sqm", "oem"] as const).map((k, i) => (
                <motion.div
                  key={k}
                  custom={i}
                  variants={fade}
                  initial="hidden"
                  animate="show"
                  className="rounded-xl border bg-card/80 p-3 text-center shadow-sm backdrop-blur"
                >
                  <p className="text-xl font-semibold text-primary">
                    {dict.home.statValues[k]}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {dict.home.stats[k]}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=1400&q=80"
              alt="Premium desk lighting"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              unoptimized
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-6">
              <p className="text-sm font-medium">
                RGB desk ecosystem · Wireless charging lines · OEM tooling library
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            {dict.home.scenesTitle}
          </h2>
          <p className="mt-3 text-muted-foreground">{dict.home.scenesSubtitle}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {scenes.map((scene, i) => (
            <motion.div
              key={scene.key}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
            >
              <Card className="overflow-hidden pt-0 transition-shadow hover:shadow-lg">
                <div className="relative aspect-[5/4]">
                  <Image
                    src={scene.img}
                    alt={dict.home.scenes[scene.key].title}
                    fill
                    className="object-cover"
                    sizes="280px"
                    unoptimized
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {dict.home.scenes[scene.key].title}
                  </CardTitle>
                  <CardDescription>{dict.home.scenes[scene.key].desc}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">
              {dict.home.bestsellersTitle}
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              {dict.home.bestsellersSubtitle}
            </p>
          </div>
          <Button asChild variant="quote">
            <Link href={`${base}/contact/`}>{dict.cta.wholesale}</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((p, i) => (
            <motion.div
              key={p.id}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <Card className="flex h-full flex-col overflow-hidden pt-0">
                <div className="relative aspect-[4/3] bg-muted">
                  <Image
                    src={p.image}
                    alt={locale === "zh" ? p.titleZh : p.titleEn}
                    fill
                    className="object-cover"
                    sizes="320px"
                    unoptimized
                  />
                </div>
                <CardHeader className="space-y-2">
                  <CardTitle className="text-base leading-snug">
                    {locale === "zh" ? p.titleZh : p.titleEn}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">
                    {locale === "zh" ? p.shortZh : p.shortEn}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <Badge variant="outline">{p.price}</Badge>
                    <Badge variant="secondary">
                      MOQ {p.moq.toLocaleString()}+
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto flex gap-2">
                  <Button asChild variant="default" className="flex-1">
                    <Link href={`${base}/products/${p.id}/`}>
                      {dict.common.details}
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1">
                    <Link href={`${base}/contact/?sku=${encodeURIComponent(p.sku)}`}>
                      {dict.cta.quickQuote}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y bg-muted/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight">
              {dict.home.advantagesTitle}
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {(
              [
                ["factory", Factory],
                ["certs", ShieldCheck],
                ["shipping", Truck],
              ] as const
            ).map(([key, Icon], i) => (
              <motion.div
                key={key}
                custom={i}
                variants={fade}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <CardTitle className="text-lg">
                      {dict.home.advantages[key].title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {dict.home.advantages[key].desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <Globe2 className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wide">
                Export footprint
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              {dict.home.trustTitle}
            </h2>
            <p className="mt-3 text-muted-foreground">{dict.home.trustSubtitle}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Germany", "France", "USA", "UK", "Japan", "Australia", "UAE"].map(
                (c) => (
                  <Badge key={c} variant="outline">
                    {c}
                  </Badge>
                ),
              )}
            </div>
          </div>
          <div className="grid gap-4">
            {(["one", "two"] as const).map((k, i) => (
              <motion.div
                key={k}
                custom={i}
                variants={fade}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                    <Award className="mt-1 h-5 w-5 text-primary" />
                    <div>
                      <CardDescription className="text-base text-foreground">
                        “{dict.home.testimonials[k].quote}”
                      </CardDescription>
                      <p className="mt-3 text-xs font-medium text-muted-foreground">
                        {dict.home.testimonials[k].author}
                      </p>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
