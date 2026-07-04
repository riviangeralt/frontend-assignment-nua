import { useCart } from "@context";
import { Button } from "@atoms";
import type { Product } from "@typings/product";
import { Link } from "react-router-dom";
import styles from "./ProductCard.module.scss";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem, items, removeItem } = useCart();

  const isItemInCart = items.some((e) => e.id == String(product.id));
  const onAddToCard = () => {
    addItem({
      id: String(product.id),
      productId: product.id,
      name: product.title,
      image: product.image,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <img src={product.image} alt={product.title} className={styles.image} />
      </Link>
      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <Link to={`/product/${product.id}`} className={styles.title}>
          {product.title}
        </Link>
        <div className={styles.rating}>
          <span className={styles.ratingStars}>★ {product.rating.rate}</span>
          <span className={styles.ratingCount}>({product.rating.count})</span>
        </div>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <Button
          variant={isItemInCart ? "danger" : "primary"}
          className={styles.cartButton}
          onClick={isItemInCart ? () => removeItem(String(product.id)) : onAddToCard}
        >
          {isItemInCart ? "Remove from Cart" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
