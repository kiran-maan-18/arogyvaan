"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/products";
import { useScrollReveal } from "@/hooks/useScrollAnimation";

export function ChooseRitualSection() {
  const ref = useScrollReveal<HTMLDivElement>({ stagger: 0.15 });

  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:py-36">
      <SectionHeading
        eyebrow="Three Rituals"
        title="Choose Your Ritual"
        subtitle="Each blend is formulated for a distinct moment of your day — pick the one that meets you where you are."
      />
      <div
        ref={ref}
        data-stagger-children
        className="mt-16 grid gap-8 md:grid-cols-3"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
