
import { useState } from 'react';

import type { Product } from '../types/product';
import type { CartItem } from '../types/cart';

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  function addToCart(product: Product) {
    if (!product.is_available) return;

    setCart((previous) => {
      const existing = previous.find(
        (item) =>
          item.product.product_id === product.product_id
      );

      if (existing) {
        return previous.map((item) =>
          item.product.product_id === product.product_id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { product, quantity: 1 }];
    });
  }

  function removeFromCart(productId: number) {
    setCart((previous) =>
      previous.filter(
        (item) => item.product.product_id !== productId
      )
    );
  }

  function updateQuantity(
    productId: number,
    quantity: number
  ) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((previous) =>
      previous.map((item) =>
        item.product.product_id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }

  const total = cart.reduce(
    (sum, item) =>
      sum + Math.round(Number(item.product.price) * 100)
        * item.quantity,
    0
  ) / 100;

  function clearCart() {
    setCart([]);
  }

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    total,
    clearCart
  };
}
