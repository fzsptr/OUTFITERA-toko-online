// src/controllers/useCartController.ts
import { useState } from "react";
import type { Cart, CartItem } from "../models/cart";
import type { Product } from "../models/product";

const emptyCart: Cart = { items: [], totalItems: 0, totalPrice: 0 };

function recalculate(items: CartItem[]): Cart {
  return {
    items,
    totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
    totalPrice: items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  };
}

export function useCartController() {
  const [cart, setCart] = useState<Cart>(emptyCart);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.items.find((i) => i.product.id === product.id);
      const newItems = existing
        ? prev.items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        : [...prev.items, { product, quantity: 1 }];
      return recalculate(newItems);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) =>
      recalculate(prev.items.filter((i) => i.product.id !== productId))
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return removeFromCart(productId);
    setCart((prev) =>
      recalculate(
        prev.items.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        )
      )
    );
  };

  const clearCart = () => setCart(emptyCart);

  return { cart, addToCart, removeFromCart, updateQuantity, clearCart };
}