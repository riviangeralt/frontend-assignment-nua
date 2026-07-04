export interface CartItemVariant {
  color?: string;
  size?: string;
}

export interface CartItem {
  id: string;
  productId: number;
  name: string;
  image: string;
  price: number;
  variant?: CartItemVariant;
  quantity: number;
}
