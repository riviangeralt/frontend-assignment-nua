import { useEffect, useState } from "react";
import { fetchProducts } from "@api-client";
import type { Product } from "@typings/product";
import { ProductCard } from "@molecules";
import { Skeleton } from "@atoms";
import styles from "./ProductListingPage.module.scss";

const SKELETON_COUNT = 8;

export function ProductListingPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div key={i} className={styles.skeletonCard}>
            <Skeleton className={styles.skeletonImage} />
            <Skeleton className={styles.skeletonLine} />
            <Skeleton className={styles.skeletonLineShort} />
            <Skeleton className={styles.skeletonButton} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
