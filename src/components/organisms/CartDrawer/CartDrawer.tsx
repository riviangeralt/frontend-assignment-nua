import { Drawer } from "@atoms";
import { CartItem } from "@molecules";
import styles from "./CartDrawer.module.scss";
import { useCart } from "@context";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { items } = useCart();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const grandTotal = subtotal;

  return (
    <Drawer isOpen={isOpen} onClose={onClose}>
      <div className={styles.content}>
        {items.length === 0 ? (
          <p className={styles.placeholder}>Your cart is empty</p>
        ) : (
          items.map((item) => <CartItem key={item.id} item={item} />)
        )}
      </div>

      {items.length > 0 && (
        <div className={styles.footer}>
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRowTotal}>
            <span>Grand Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      )}
    </Drawer>
  );
};
export default CartDrawer;
