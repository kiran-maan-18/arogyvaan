"use client";

import { Leaf } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/lib/products";
import { useScrollReveal } from "@/hooks/useScrollAnimation";

function uniqueIngredients() {
  const seen = new Map<
    string,
    { name: string; benefit: string; description: string; color: string }
  >();
  for (const product of products) {
    for (const ingredient of product.ingredients) {
      if (!seen.has(ingredient.name)) {
        seen.set(ingredient.name, { ...ingredient, color: product.accentColor });
      }
    }
  }
  return Array.from(seen.values());
}

export function IngredientExperience() {
  const ingredients = uniqueIngredients();
  const ref = useScrollReveal<HTMLDivElement>({ stagger: 0.08, y: 30 });

  return (
    <section className="bg-bg-elevated py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The Botanicals"
          title="An Ingredient Experience"
          subtitle="Every ritual is built from a small, honest list of Ayurvedic botanicals — nothing hidden, nothing synthetic."
        />

        <div
          ref={ref}
          data-stagger-children
          className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4"
        >
          {ingredients.map((ingredient) => (
            <div
              key={ingredient.name}
              className="group flex flex-col items-center rounded-2xl border border-cream/10 bg-bg px-5 py-8 text-center transition-colors hover:border-cream/25"
              style={{ perspective: "600px" }}
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full [transform-style:preserve-3d] animate-spin-slow"
                style={{
                  background: `linear-gradient(140deg, ${ingredient.color}55, ${ingredient.color}15)`,
                }}
              >
                <Leaf
                  className="h-7 w-7"
                  style={{ color: ingredient.color }}
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-5 font-heading text-lg text-cream">
                {ingredient.name}
              </p>
              <p
                className="mt-1 text-xs tracking-wide uppercase"
                style={{ color: ingredient.color }}
              >
                {ingredient.benefit}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-cream/50">
                {ingredient.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
