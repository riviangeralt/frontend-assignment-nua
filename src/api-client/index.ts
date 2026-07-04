import type { Product } from "@typings/product";
import { api } from "./axios";
import { routes } from "./routes";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const ARTIFICIAL_DELAY_MS = 3000 + Math.random() * 1000;

export const fetchProducts = async (): Promise<Product[]> => {
  await delay(ARTIFICIAL_DELAY_MS);
  return api({ method: routes.PRODUCTS.METHOD, url: routes.PRODUCTS.URL });
};

export const fetchProductById = async (id: string): Promise<Product> => {
  await delay(ARTIFICIAL_DELAY_MS);
  const { URL, METHOD } = routes.PRODUCT_DETAIL(id);
  return api({ method: METHOD, url: URL });
};
