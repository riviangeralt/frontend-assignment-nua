import { createContext, useContext, type ReactNode } from "react";
import type { CartItem } from "@typings/cart";
import { useLocalStorage } from "@hooks";

interface CartContextValue {
  itemCount: number;
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>("cart_items", []);
  const value: CartContextValue = {
    items: items,
    itemCount: items.length,
    addItem: (item: CartItem) => {
      const exists = items.some((e) => e.id === item.id);
      const updatedItems = exists
        ? items.map((e) =>
            e.id === item.id
              ? { ...e, quantity: e.quantity + item.quantity }
              : e,
          )
        : [...items, item];
      setItems(updatedItems);
    },
    removeItem: (id: String) => {
      const filteredItems = items.filter((e) => e.id != id);
      setItems(filteredItems);
    },
    updateQuantity: (id: String, quantity: number) => {
      const itemsWithUpdatedQuantity =
        quantity <= 0
          ? items.filter((e) => e.id !== id)
          : items.map((e) => (e.id === id ? { ...e, quantity } : e));
      setItems(itemsWithUpdatedQuantity);
    },
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
