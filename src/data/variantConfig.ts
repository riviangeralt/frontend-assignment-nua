import type { Product } from "@typings/product";

const CLOTHING_CATEGORIES = ["men's clothing", "women's clothing"];

const COLORS = ["Black", "White", "Red", "Blue", "Green"];
const SIZES = ["S", "M", "L", "XL"];

export type StockStatus = "available" | "low-stock" | "sold-out";

export interface SizeVariant {
  size: string;
  status: StockStatus;
}

export interface ProductVariants {
  colors: string[];
  sizes: SizeVariant[];
}

export function hasVariants(product: Product): boolean {
  return CLOTHING_CATEGORIES.includes(product.category);
}

export function getVariantsForProduct(product: Product): ProductVariants {
  const colors = COLORS.slice(0, (product.id % 3) + 2);

  const sizes: SizeVariant[] = SIZES.map((size, i) => {
    const stockLevel = (product.id + i) % 5;
    const status: StockStatus =
      stockLevel === 0 ? "sold-out" : stockLevel === 1 ? "low-stock" : "available";
    return { size, status };
  });

  return { colors, sizes };
}
