import productsData from "../../data/products.json";

/**
 * 产品基础类型定义
 */
export interface Product {
  id: string; // 对应 URL slug
  sku: string;
  price: string;
  moq: number;
  image: string; // 主图
  images: string[]; // 轮播图列表
  tags: string[]; // 标签：如 "Home Office", "Gaming"
  certifications: string[]; // 认证：如 "CE", "RoHS"
  // 国际化内容
  titleEn: string;
  titleZh: string;
  shortEn: string;
  shortZh: string;
  descriptionEn?: string;
  descriptionZh?: string;
  // 规格属性
  specs?: Record<string, string>;
}

// 导出原始数据（类型安全）
export const products = productsData as Product[];

/**
 * 获取所有产品
 */
export function getAllProducts(): Product[] {
  return products;
}

/**
 * 获取推荐产品（如首页展示）
 */
export function getFeaturedProducts(limit?: number): Product[] {
  return limit ? products.slice(0, limit) : products;
}

/**
 * 根据 ID (slug) 获取产品详情
 */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.id === slug);
}

/**
 * 根据标签获取产品
 */
export function getProductsByTag(tag: string): Product[] {
  return products.filter((p) => p.tags.includes(tag));
}

/**
 * 获取相关产品（排除当前产品）
 */
export function getRelatedProducts(currentSlug: string, limit: number = 3): Product[] {
  return products
    .filter((p) => p.id !== currentSlug)
    .slice(0, limit);
}
