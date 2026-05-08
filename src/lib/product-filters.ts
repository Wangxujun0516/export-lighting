import type { Product } from "./products";

export type CctFilterKey = "any" | "warm" | "neutral" | "cool" | "rgb";

export function matchesCctFilter(product: Product, key: CctFilterKey): boolean {
  if (key === "any") return true;
  const s = `${product.specs.cct}`.toLowerCase();
  if (key === "rgb") return s.includes("rgb");
  if (key === "warm") {
    return (
      /\b(1[67]|2[0-9]|3[0-5])[0-9]{2}k\b/.test(s) ||
      s.includes("warm") ||
      s.includes("2700") ||
      s.includes("3000") ||
      s.includes("2500")
    );
  }
  if (key === "neutral") {
    return (
      s.includes("4000") ||
      s.includes("4500") ||
      s.includes("neutral") ||
      s.includes("3500") ||
      s.includes("4000k")
    );
  }
  if (key === "cool") {
    return (
      s.includes("5000") ||
      s.includes("5700") ||
      s.includes("6500") ||
      s.includes("cool") ||
      /\b(4[5-9]|5|6)[0-9]{2,3}k\b/.test(s)
    );
  }
  return true;
}

export function filterProducts(
  list: Product[],
  opts: {
    category: string;
    cct: CctFilterKey;
    features: Set<string>;
  },
): Product[] {
  return list.filter((p) => {
    if (opts.category !== "all" && p.category !== opts.category) return false;
    if (!matchesCctFilter(p, opts.cct)) return false;
    for (const f of opts.features) {
      if (!p.features.includes(f as Product["features"][number])) return false;
    }
    return true;
  });
}
