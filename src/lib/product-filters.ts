import type { Product } from "./products";

export interface ProductFilters {
  tag?: string;
  search?: string;
}

/**
 * 根据标签和搜索词过滤产品
 * 适配方案 A：简化为标签筛选
 */
export function filterProducts(
  list: Product[],
  opts: ProductFilters,
): Product[] {
  return list.filter((p) => {
    // 1. 标签过滤
    if (opts.tag && opts.tag !== "all" && !p.tags.includes(opts.tag)) {
      return false;
    }

    // 2. 搜索过滤（支持中英文标题和 SKU）
    if (opts.search) {
      const s = opts.search.toLowerCase();
      const match =
        p.titleEn.toLowerCase().includes(s) ||
        p.titleZh.toLowerCase().includes(s) ||
        p.sku.toLowerCase().includes(s);
      if (!match) return false;
    }

    return true;
  });
}
