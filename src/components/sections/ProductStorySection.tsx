"use client";

import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";
import { useScrollReveal } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

export function ProductStorySection({
  product,
  reverse = false,
}: {
  product: Product;
  reverse?: boolean;
}) {
  const ref = useScrollReveal<HTMLDivElement>({ y: 60 });

  return (
    <section className="relative overflow-hidden border-t border-cream/5 py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: `radial-gradient(circle at ${reverse ? "80%" : "20%"} 30%, ${product.accentColor}22, transparent 55%)`,
        }}
      />
      <div
        ref={ref}
        className={cn(
          "relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 md:gap-20",
        )}
      >
        <div className={cn(reverse && "md:order-2")}>
          <div
            className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[2rem] border border-cream/10"
            style={{
              background: `linear-gradient(160deg, ${product.accentColor}30, #0d1611 75%)`,
            }}
          >
            <div className="animate-float">
              <div
                className="h-56 w-36 rounded-b-[3rem] rounded-t-xl border-t-8 shadow-2xl"
                style={{
                  background: "linear-gradient(180deg, #1c2b22, #0d1611)",
                  borderColor: product.accentColor,
                }}
              />
            </div>
            <div
              className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full blur-3xl"
              style={{ background: `${product.accentColor}55` }}
            />
          </div>
        </div>

        <div className={cn(reverse && "md:order-1")}>
          <span
            className="text-xs tracking-[0.3em] uppercase"
            style={{ color: product.accentColor }}
          >
            {product.positioning}
          </span>
          <h2 className="mt-4 font-heading text-4xl leading-tight text-cream md:text-5xl">
            {product.name}
          </h2>
          <p className="mt-2 font-heading text-lg italic text-cream/55">
            {product.tagline}
          </p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/65">
            {product.story}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-cream/70"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: product.accentColor }}
                  strokeWidth={2}
                />
                {benefit}
              </li>
            ))}
          </ul>

          <p
            className="mt-8 font-heading text-xl italic"
            style={{ color: product.accentColor }}
          >
            &ldquo;{product.brandLine}&rdquo;
          </p>

          <Link
            href={`/products/${product.slug}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-cream/20 px-6 py-3 text-sm text-cream transition-colors hover:border-gold hover:text-gold"
          >
            Explore {product.name}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
