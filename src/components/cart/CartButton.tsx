"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const { count, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label="Open cart"
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-cream/10",
        className,
      )}
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-semibold text-bg">
          {count}
        </span>
      )}
    </button>
  );
}
