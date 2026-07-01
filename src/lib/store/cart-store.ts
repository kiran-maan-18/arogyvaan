import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types/cart";

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addLine: (line: CartLine) => void;
  removeLine: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      addLine: (line) => {
        const existing = get().lines.find((l) => l.variantId === line.variantId);
        if (existing) {
          set({
            lines: get().lines.map((l) =>
              l.variantId === line.variantId
                ? { ...l, quantity: l.quantity + line.quantity }
                : l,
            ),
            isOpen: true,
          });
        } else {
          set({ lines: [...get().lines, line], isOpen: true });
        }
      },
      removeLine: (variantId) =>
        set({ lines: get().lines.filter((l) => l.variantId !== variantId) }),
      updateQuantity: (variantId, quantity) =>
        set({
          lines:
            quantity <= 0
              ? get().lines.filter((l) => l.variantId !== variantId)
              : get().lines.map((l) =>
                  l.variantId === variantId ? { ...l, quantity } : l,
                ),
        }),
      clearCart: () => set({ lines: [] }),
    }),
    {
      name: "arogyvan-cart",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}
