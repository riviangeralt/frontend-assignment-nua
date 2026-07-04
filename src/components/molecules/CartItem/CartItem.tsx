import { MdDeleteOutline } from "react-icons/md";
import { useCart } from "@context";
import { Button, QuantityStepper } from "@atoms";
import type { CartItem as CartItemModel } from "@typings/cart";
import styles from "./CartItem.module.scss";

interface CartItemProps {
  item: CartItemModel;
}

const CartItem = ({ item }: CartItemProps) => {
  const { removeItem, updateQuantity } = useCart();

  const variantLabel = item.variant
    ? [item.variant.color, item.variant.size].filter(Boolean).join(" / ")
    : null;

  return (
    <div className={styles.row}>
      <div className={styles.thumbnailFrame}>
        <img src={item.image} alt={item.name} className={styles.thumbnail} />
      </div>
      <div className={styles.details}>
        <p className={styles.name}>{item.name}</p>
        {variantLabel && <p className={styles.variant}>{variantLabel}</p>}
        <p className={styles.unitPrice}>${item.price.toFixed(2)} each</p>
        <QuantityStepper
          quantity={item.quantity}
          onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
          onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
        />
      </div>
      <div className={styles.rightColumn}>
        <p className={styles.lineTotal}>${(item.price * item.quantity).toFixed(2)}</p>
        <Button
          variant="icon"
          className={styles.removeButton}
          aria-label="Remove item"
          onClick={() => removeItem(item.id)}
        >
          <MdDeleteOutline />
        </Button>
      </div>
    </div>
  );
};

export default CartItem;
