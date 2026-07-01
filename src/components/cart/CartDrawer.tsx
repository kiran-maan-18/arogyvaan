"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import { drawerSlide } from "@/lib/animations";
import { CartItem } from "./CartItem";

export function CartDrawer() {
  const { lines, isOpen, closeCart, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-bg/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[95] flex h-dvh w-full max-w-md flex-col bg-bg-elevated shadow-2xl"
            variants={drawerSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-6 py-5">
              <h2 className="font-heading text-2xl">Your Ritual Bag</h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="text-cream/60 hover:text-cream"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-cream/50">
                  <p className="font-heading text-xl text-cream/70">
                    Your bag is empty
                  </p>
                  <p className="text-sm">
                    Begin your ritual — explore the collection.
                  </p>
                  <Link
                    href="/products"
                    onClick={closeCart}
                    className="mt-2 rounded-full border border-gold/50 px-5 py-2 text-sm text-gold transition-colors hover:bg-gold hover:text-bg"
                  >
                    Shop Collection
                  </Link>
                </div>
              ) : (
                lines.map((line) => <CartItem key={line.variantId} line={line} />)
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-cream/10 px-6 py-6">
                <div className="mb-4 flex items-center justify-between text-sm text-cream/70">
                  <span>Subtotal</span>
                  <span className="font-heading text-xl text-cream">
                    {formatPrice(total)}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full rounded-full bg-gold py-3.5 text-center font-medium text-bg transition-transform hover:scale-[1.01]"
                >
                  Proceed to Checkout
                </Link>
                <p className="mt-3 text-center text-xs text-cream/40">
                  Shipping & taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
