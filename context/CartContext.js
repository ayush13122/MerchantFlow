"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { findProduct } from "@/lib/products";

const CartContext = createContext(null);
const STORAGE_KEY = "merchantflow-cart-v1";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCart(parsed.filter((item) => findProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0));
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  const addItem = useCallback((id, quantity = 1) => {
    const product = findProduct(id);
    if (!product || !product.inStock) return;
    setCart((current) => {
      const found = current.find((item) => item.id === id);
      return found
        ? current.map((item) => item.id === id ? { ...item, quantity: Math.min(item.quantity + quantity, 10) } : item)
        : [...current, { id, quantity: Math.min(quantity, 10) }];
    });
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    setCart((current) => quantity <= 0 ? current.filter((item) => item.id !== id) : current.map((item) => item.id === id ? { ...item, quantity: Math.min(quantity, 10) } : item));
  }, []);

  const removeItem = useCallback((id) => setCart((current) => current.filter((item) => item.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const value = useMemo(() => {
    const items = cart.map((item) => ({ ...item, product: findProduct(item.id) })).filter((item) => item.product);
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const originalTotal = items.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
    return { cart: items, count, subtotal, originalTotal, savings: originalTotal - subtotal, addItem, updateQuantity, removeItem, clearCart, ready };
  }, [cart, addItem, updateQuantity, removeItem, clearCart, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
