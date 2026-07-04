export const routes = {
  PRODUCTS: { URL: "/products", METHOD: "GET" },
  PRODUCT_DETAIL: (id: string) => ({ URL: `/products/${id}`, METHOD: "GET" }),
};
