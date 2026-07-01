"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Product } from "@/types/product";
import { useCart } from "@/hooks/useCart";
import { formatPrice, cn } from "@/lib/utils";

export function AddToCartBar({ product }: { product: Product }) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addLine } = useCart();
  const variant = product.variants[variantIndex];

  function handleAddToCart() {
    addLine({
      productId: product.id,
      slug: product.slug,
      variantId: variant.id,
      name: product.name,
      variantLabel: variant.label,
      price: variant.price,
      quantity,
      accent: product.accentColor,
    });
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {product.variants.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setVariantIndex(i)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm transition-colors",
              i === variantIndex
                ? "border-gold text-gold"
                : "border-cream/20 text-cream/60 hover:border-cream/40",
            )}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <span className="font-heading text-3xl text-cream">
          {formatPrice(variant.price)}
        </span>
        {variant.compareAtPrice && (
          <span className="text-sm text-cream/40 line-through">
            {formatPrice(variant.compareAtPrice)}
          </span>
        )}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex items-center gap-4 rounded-full border border-cream/15 px-4 py-3">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="text-cream/70 hover:text-cream"
          >
            <Minus className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <span className="w-4 text-center">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="text-cream/70 hover:text-cream"
          >
            <Plus className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 rounded-full bg-gold py-3.5 font-medium text-bg transition-transform hover:scale-[1.01]"
        >
          Add To Cart
        </button>
      </div>

      {/* mobile sticky buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-cream/10 bg-bg-elevated/95 px-6 py-4 backdrop-blur-sm md:hidden">
        <div>
          <p className="text-xs text-cream/50">{variant.label}</p>
          <p className="font-heading text-xl text-cream">
            {formatPrice(variant.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="rounded-full bg-gold px-6 py-3 text-sm font-medium text-bg"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}
