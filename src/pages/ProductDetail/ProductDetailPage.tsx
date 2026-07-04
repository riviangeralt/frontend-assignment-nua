import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { fetchProductById } from "@api-client";
import { useCart } from "@context";
import { Skeleton, Button, QuantityStepper } from "@atoms";
import type { Product } from "@typings/product";
import { getVariantsForProduct, hasVariants } from "@data/variantConfig";
import styles from "./ProductDetailPage.module.scss";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [mainImage, setMainImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    if (!id) return;
    fetchProductById(id).then((p) => {
      setProduct(p);
      setMainImage(p.image);
    });
  }, [id]);

  const variants = useMemo(
    () => (product && hasVariants(product) ? getVariantsForProduct(product) : null),
    [product],
  );

  const selectedColor = searchParams.get("color") ?? variants?.colors[0] ?? null;
  const selectedSize = searchParams.get("size") ?? variants?.sizes[0]?.size ?? null;
  const selectedSizeInfo = variants?.sizes.find((s) => s.size === selectedSize) ?? null;
  const isSoldOut = variants !== null && selectedSizeInfo?.status === "sold-out";

  const updateVariant = (key: "color" | "size", value: string) => {
    const next = new URLSearchParams(searchParams);
    next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const handleAddToCart = () => {
    if (!product || isSoldOut) return;
    addItem({
      id: variants ? `${product.id}-${selectedColor}-${selectedSize}` : String(product.id),
      productId: product.id,
      name: product.title,
      image: product.image,
      price: product.price,
      quantity,
      variant: variants
        ? { color: selectedColor ?? undefined, size: selectedSize ?? undefined }
        : undefined,
    });
  };

  if (!product) {
    return (
      <div className={styles.layout}>
        <div className={styles.gallery}>
          <div className={styles.mainImageFrame}>
            <Skeleton className={styles.skeletonFill} />
          </div>
          <div className={styles.thumbnails}>
            <div className={styles.thumbnailButton}>
              <Skeleton className={styles.skeletonFill} />
            </div>
            <div className={styles.thumbnailButton}>
              <Skeleton className={styles.skeletonFill} />
            </div>
            <div className={styles.thumbnailButton}>
              <Skeleton className={styles.skeletonFill} />
            </div>
          </div>
        </div>
        <div className={styles.info}>
          <Skeleton className={styles.skeletonCategory} />
          <Skeleton className={styles.skeletonTitle} />
          <Skeleton className={styles.skeletonPrice} />
          <Skeleton className={styles.skeletonDescription} />
          <Skeleton className={styles.skeletonDescription} />
          <Skeleton className={styles.skeletonButton} />
        </div>
      </div>
    );
  }

  const thumbnails = [product.image, product.image, product.image];

  return (
    <div className={styles.layout}>
      <div className={styles.gallery}>
        <div className={styles.mainImageFrame}>
          <img src={mainImage ?? product.image} alt={product.title} className={styles.mainImage} />
        </div>
        <div className={styles.thumbnails}>
          {thumbnails.map((thumb, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.thumbnailButton} ${mainImage === thumb ? styles.thumbnailActive : ""}`}
              onClick={() => setMainImage(thumb)}
            >
              <img src={thumb} alt={`${product.title} view ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>

      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h1 className={styles.title}>{product.title}</h1>

        <div className={styles.rating}>
          <span className={styles.ratingStars}>★ {product.rating.rate}</span>
          <span className={styles.ratingCount}>({product.rating.count} reviews)</span>
        </div>

        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <p className={styles.description}>{product.description}</p>

        {variants && (
          <>
            <div className={styles.section}>
              <span className={styles.sectionLabel}>
                Color{selectedColor ? `: ${selectedColor}` : ""}
              </span>
              <div className={styles.colors}>
                {variants.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={color}
                    className={`${styles.colorSwatch} ${selectedColor === color ? styles.selected : ""}`}
                    style={{ backgroundColor: color.toLowerCase() }}
                    onClick={() => updateVariant("color", color)}
                  />
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <span className={styles.sectionLabel}>Size</span>
              <div className={styles.sizes}>
                {variants.sizes.map(({ size, status }) => (
                  <button
                    key={size}
                    type="button"
                    disabled={status === "sold-out"}
                    className={`${styles.sizeButton} ${selectedSize === size ? styles.selected : ""} ${styles[status]}`}
                    onClick={() => updateVariant("size", size)}
                  >
                    {size}
                    {status === "low-stock" && <span className={styles.stockDot} />}
                  </button>
                ))}
              </div>
              {selectedSizeInfo?.status === "low-stock" && (
                <span className={styles.stockWarning}>Only a few left</span>
              )}
              {isSoldOut && <span className={styles.stockWarning}>Out of stock</span>}
            </div>
          </>
        )}

        <div className={styles.section}>
          <span className={styles.sectionLabel}>Quantity</span>
          <QuantityStepper
            quantity={quantity}
            onIncrease={() => setQuantity((q) => q + 1)}
            onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
          />
        </div>

        <Button
          variant="primary"
          className={styles.addToCartButton}
          disabled={isSoldOut}
          onClick={handleAddToCart}
        >
          {isSoldOut ? "Sold Out" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}
