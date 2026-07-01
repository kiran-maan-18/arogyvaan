"use client";

import { useState } from "react";
import { Check, ChevronDown, Leaf } from "lucide-react";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";
import { ReviewList } from "./ReviewList";

const TABS = ["Benefits", "Ingredients", "How To Use", "FAQs", "Reviews"] as const;
type Tab = (typeof TABS)[number];

export function ProductTabs({ product }: { product: Product }) {
  const [active, setActive] = useState<Tab>("Benefits");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-cream/10 pb-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm transition-colors",
              active === tab
                ? "bg-cream/10 text-cream"
                : "text-cream/45 hover:text-cream/80",
            )}
            style={active === tab ? { color: product.accentColor } : undefined}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="py-10">
        {active === "Benefits" && (
          <ul className="grid gap-4 sm:grid-cols-2">
            {product.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-xl border border-cream/10 p-4 text-sm text-cream/70"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: product.accentColor }}
                />
                {benefit}
              </li>
            ))}
          </ul>
        )}

        {active === "Ingredients" && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.ingredients.map((ingredient) => (
              <div
                key={ingredient.name}
                className="rounded-2xl border border-cream/10 p-6"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full"
                  style={{
                    background: `linear-gradient(140deg, ${product.accentColor}55, ${product.accentColor}15)`,
                  }}
                >
                  <Leaf className="h-5 w-5" style={{ color: product.accentColor }} />
                </div>
                <p className="mt-4 font-heading text-lg text-cream">
                  {ingredient.name}
                </p>
                <p
                  className="text-xs tracking-wide uppercase"
                  style={{ color: product.accentColor }}
                >
                  {ingredient.benefit}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-cream/55">
                  {ingredient.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {active === "How To Use" && (
          <ol className="space-y-4">
            {product.howToUse.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-heading text-sm"
                  style={{
                    background: `${product.accentColor}25`,
                    color: product.accentColor,
                  }}
                >
                  {i + 1}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-cream/70">{step}</p>
              </li>
            ))}
          </ol>
        )}

        {active === "FAQs" && (
          <div className="divide-y divide-cream/10">
            {product.faqs.map((faq, i) => (
              <div key={i} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="font-heading text-lg text-cream">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-cream/50 transition-transform",
                      openFaq === i && "rotate-180",
                    )}
                  />
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-sm leading-relaxed text-cream/60">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {active === "Reviews" && <ReviewList reviews={product.reviews} />}
      </div>
    </div>
  );
}
