"use client";

import { Star } from "lucide-react";
import type { Product } from "@/types/product";

export function ProductGallery({ product }: { product: Product }) {
  return (
    <div className="relative">
      <div
        className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] border border-cream/10"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${product.accentColor}35, #0d1611 70%)`,
        }}
      >
        <div className="animate-float">
          <div
            className="h-72 w-44 rounded-b-[3.5rem] rounded-t-2xl border-t-[10px] shadow-2xl"
            style={{
              background: "linear-gradient(180deg, #1c2b22, #0d1611)",
              borderColor: product.accentColor,
            }}
          />
        </div>

        <div
          className="absolute -bottom-16 -left-10 h-56 w-56 animate-float rounded-full blur-3xl"
          style={{ background: `${product.accentColor}45`, animationDelay: "1s" }}
        />
        <div
          className="absolute -top-10 -right-10 h-40 w-40 animate-float rounded-full blur-3xl"
          style={{ background: `${product.accentColor}35`, animationDelay: "0.4s" }}
        />

        <div className="absolute top-6 left-6 rounded-full bg-bg/70 px-4 py-2 backdrop-blur-sm">
          <div className="flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
            <span className="text-xs text-cream">
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="aspect-square rounded-2xl border border-cream/10"
            style={{
              background: `linear-gradient(${140 + i * 40}deg, ${product.accentColor}25, #0d1611 80%)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
