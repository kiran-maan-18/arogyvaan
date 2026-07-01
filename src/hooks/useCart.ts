"use client";

import { useCartStore, cartTotal, cartCount } from "@/lib/store/cart-store";

export function useCart() {
  const lines = useCartStore((s) => s.lines);
  const isOpen = useCartStore((s) => s.isOpen);
  const openCart = useCartStore((s) => s.openCart);
  const closeCart = useCartStore((s) => s.closeCart);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const addLine = useCartStore((s) => s.addLine);
  const removeLine = useCartStore((s) => s.removeLine);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);

  return {
    lines,
    isOpen,
    openCart,
    closeCart,
    toggleCart,
    addLine,
    removeLine,
    updateQuantity,
    clearCart,
    total: cartTotal(lines),
    count: cartCount(lines),
  };
}
