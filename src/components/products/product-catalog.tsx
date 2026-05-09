"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/lib/i18n-config";
import type { Product } from "@/lib/products";
import { filterProducts } from "@/lib/product-filters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AnimatePresence, motion } from "framer-motion";

export function ProductCatalog({
  locale,
  dict,
  products,
}: {
  locale: Locale;
  dict: Dictionary;
  products: Product[];
}) {
  const [tag, setTag] = React.useState<string>("all");
  const [search, setSearch] = React.useState<string>("");

  // 获取所有唯一标签
  const allTags = React.useMemo(() => {
    const tags = new Set<string>();
    products.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return ["all", ...Array.from(tags)];
  }, [products]);

  const filtered = React.useMemo(
    () => filterProducts(products, { tag, search }),
    [products, tag, search],
  );

  const base = `/${locale}`;

  return (
    <div className="space-y-8">
      {/* 筛选区域 */}
      <div className="grid gap-4 rounded-xl border bg-card p-4 shadow-sm md:grid-cols-2">
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground uppercase tracking-wider">
            {dict.products.filters.category}
          </Label>
          <div className="flex flex-wrap gap-2 pt-1">
            {allTags.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  tag === t
                    ? "bg-primary text-primary-foreground font-medium"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                }`}
              >
                {t === "all" ? dict.products.filters.all : t}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground uppercase tracking-wider">
            {dict.common.search || "Search"}
          </Label>
          <Input
            placeholder={dict.products.filters.searchPlaceholder || "Search SKU / Name..."}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-background"
          />
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-20 text-center text-muted-foreground"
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
                key={p.id}
                layout
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <Card className="group flex h-full flex-col overflow-hidden pt-0 transition-all hover:shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                    <Image
                      src={p.image}
                      alt={locale === "zh" ? p.titleZh : p.titleEn}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      unoptimized
                    />
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1">
                      {p.tags.slice(0, 3).map((t) => (
                        <Badge key={t} variant="secondary" className="bg-background/80 text-[10px] backdrop-blur-sm">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <CardHeader className="space-y-1 p-4">
                    <CardTitle className="text-lg leading-snug">
                      {locale === "zh" ? p.titleZh : p.titleEn}
                    </CardTitle>
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {locale === "zh" ? p.shortZh : p.shortEn}
                    </p>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-2 p-4 pt-0 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-primary">
                        {p.price}
                      </span>
                      <span className="text-muted-foreground">
                        {dict.products.card.moq}: {p.moq.toLocaleString()}+
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2 p-4 pt-0">
                    <Button asChild variant="default" className="flex-1">
                      <Link href={`${base}/products/${p.id}/`}>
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
