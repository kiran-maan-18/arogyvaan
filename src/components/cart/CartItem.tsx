"use client";

import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import type { CartLine } from "@/types/cart";

export function CartItem({ line }: { line: CartLine }) {
  const { updateQuantity, removeLine } = useCart();

  return (
    <div className="flex gap-4 border-b border-cream/10 py-5">
      <div
        className="h-20 w-16 shrink-0 rounded-md"
        style={{
          background: `linear-gradient(160deg, ${line.accent}55, ${line.accent}15)`,
        }}
      />
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-heading text-lg leading-tight">{line.name}</p>
            <p className="text-xs text-cream/50">{line.variantLabel}</p>
          </div>
          <button
            type="button"
            onClick={() => removeLine(line.variantId)}
            aria-label={`Remove ${line.name}`}
            className="text-cream/40 transition-colors hover:text-cream"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full border border-cream/15 px-2 py-1">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(line.variantId, line.quantity - 1)}
              className="text-cream/70 hover:text-cream"
            >
              <Minus className="h-3 w-3" strokeWidth={1.5} />
            </button>
            <span className="w-4 text-center text-sm">{line.quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(line.variantId, line.quantity + 1)}
              className="text-cream/70 hover:text-cream"
            >
              <Plus className="h-3 w-3" strokeWidth={1.5} />
            </button>
          </div>
          <p className="text-sm text-gold">
            {formatPrice(line.price * line.quantity)}
          </p>
        </div>
      </div>
    </div>
  );
}
