"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/lib/i18n-config";
import type { Product, ProductCategory, ProductFeature } from "@/lib/products";
import { filterProducts, type CctFilterKey } from "@/lib/product-filters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AnimatePresence, motion } from "framer-motion";

const categories: Array<ProductCategory | "all"> = [
  "all",
  "desk-lamp",
  "ambient",
  "floor-lamp",
  "strip-light",
];

const cctKeys: CctFilterKey[] = ["any", "warm", "neutral", "cool", "rgb"];

const featureKeys: ProductFeature[] = [
  "rgb",
  "wireless-charging",
  "eye-caring",
  "dimmable",
  "voice",
  "usb-c",
  "scheduler",
];

export function ProductCatalog({
  locale,
  dict,
  products,
}: {
  locale: Locale;
  dict: Dictionary;
  products: Product[];
}) {
  const [category, setCategory] = React.useState<string>("all");
  const [cct, setCct] = React.useState<CctFilterKey>("any");
  const [features, setFeatures] = React.useState<Set<string>>(new Set());

  const filtered = React.useMemo(
    () => filterProducts(products, { category, cct, features }),
    [products, category, cct, features],
  );

  const toggleFeature = (key: string) => {
    setFeatures((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const base = `/${locale}`;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-xl border bg-card p-4 shadow-sm md:grid-cols-3">
        <div className="space-y-2">
          <Label>{dict.products.filters.category}</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c === "all"
                    ? dict.products.filters.all
                    : dict.products.categories[c]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>{dict.products.filters.cct}</Label>
          <Select value={cct} onValueChange={(v) => setCct(v as CctFilterKey)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {cctKeys.map((k) => (
                <SelectItem key={k} value={k}>
                  {dict.products.cctOptions[k]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 md:col-span-1">
          <Label>{dict.products.filters.features}</Label>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {featureKeys.map((f) => (
              <label
                key={f}
                className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
              >
                <Checkbox
                  checked={features.has(f)}
                  onCheckedChange={() => toggleFeature(f)}
                />
                <span>{dict.products.featureLabels[f]}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center text-muted-foreground"
          >
            {dict.products.empty}
          </motion.p>
        ) : (
          <motion.div
            key="grid"
            className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.06 },
              },
            }}
          >
            {filtered.map((p) => (
              <motion.div
                key={p.slug}
                layout
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <Card className="flex h-full flex-col overflow-hidden pt-0">
                  <div className="relative aspect-[4/3] w-full bg-muted">
                    <Image
                      src={p.images[0]}
                      alt={locale === "zh" ? p.nameZh : p.nameEn}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1">
                      {p.features.slice(0, 3).map((f) => (
                        <Badge key={f} variant="secondary" className="text-[10px]">
                          {dict.products.featureLabels[f]}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-lg leading-snug">
                      {locale === "zh" ? p.nameZh : p.nameEn}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {locale === "zh" ? p.shortZh : p.shortEn}
                    </p>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-2 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-primary">
                        {p.priceRangeUsd}
                      </span>
                      <span className="text-muted-foreground">
                        {dict.products.card.moq}: {p.moq.toLocaleString()}+
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {dict.products.card.from}
                    </p>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button asChild variant="default" className="flex-1">
                      <Link href={`${base}/products/${p.slug}/`}>
                        {dict.common.details}
                      </Link>
                    </Button>
                    <Button asChild variant="quote" className="flex-1">
                      <Link href={`${base}/contact/?sku=${encodeURIComponent(p.sku)}`}>
                        {dict.cta.quickQuote}
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
