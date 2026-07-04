import { Link } from "react-router-dom";
import { MdShoppingCart } from "react-icons/md";
import { useDisclosure } from "@hooks";
import CartDrawer from "@organisms/CartDrawer/CartDrawer";
import styles from "./Navbar.module.scss";
import { useCart } from "@context";

const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { itemCount } = useCart();

  return (
    <>
      <header className={styles.navbar}>
        <Link to="/" className={styles.logo}>
          Shop
        </Link>
        <button
          className={styles.cartButton}
          type="button"
          aria-label="Open cart"
          onClick={onOpen}
        >
          <MdShoppingCart className={styles.cartIcon} />
          {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
        </button>
      </header>
      <CartDrawer isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default Navbar;
