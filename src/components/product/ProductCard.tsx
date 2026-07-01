"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";

const PARTICLES = [
  { top: "15%", left: "18%", delay: "0s" },
  { top: "70%", left: "12%", delay: "0.6s" },
  { top: "30%", left: "82%", delay: "1.1s" },
  { top: "78%", left: "76%", delay: "1.7s" },
  { top: "50%", left: "50%", delay: "0.3s" },
];

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="group relative overflow-hidden rounded-3xl border border-cream/10 bg-bg-elevated p-10"
      variants={{
        rest: { y: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" },
        hover: {
          y: -12,
          boxShadow: `0 30px 60px -20px ${product.accentColor}55`,
        },
      }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-70"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${product.accentColor}33, transparent 65%)`,
        }}
      />

      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="pointer-events-none absolute h-1.5 w-1.5 animate-float rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-70"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            background: product.accentColor,
          }}
        />
      ))}

      <div className="relative z-10 flex h-full flex-col">
        <span
          className="text-xs tracking-[0.3em] uppercase"
          style={{ color: product.accentColor }}
        >
          {product.positioning}
        </span>

        <h3 className="mt-4 font-heading text-4xl text-cream">{product.name}</h3>
        <p className="mt-2 font-heading text-lg italic text-cream/60">
          {product.tagline}
        </p>

        <div
          className="my-8 flex h-40 items-center justify-center rounded-2xl"
          style={{
            background: `linear-gradient(160deg, ${product.accentColor}30, transparent 70%)`,
          }}
        >
          <div
            className="h-24 w-16 rounded-b-2xl rounded-t-md border-t-4"
            style={{
              background: `linear-gradient(180deg, #182720, #0d1611)`,
              borderColor: product.accentColor,
            }}
          />
        </div>

        <p className="text-sm leading-relaxed text-cream/55">
          {product.shortDescription}
        </p>

        <div className="mt-8 flex items-center justify-between">
          <span className="font-heading text-xl text-cream">
            {formatPrice(product.variants[0].price)}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center gap-1.5 text-sm tracking-wide text-cream/80 transition-colors group-hover:text-gold"
          >
            Discover
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
