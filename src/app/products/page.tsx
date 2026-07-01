import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/product/ProductCard";
import { getStoreProducts } from "@/lib/woocommerce";

export const metadata: Metadata = {
  title: "Shop The Collection",
  description:
    "Explore all three AROGYVAN rituals — Slim Ritual, Shakti Bloom, and Daily Reset. Ancient Ayurvedic wellness teas for every part of your day.",
};

export default async function ProductsPage() {
  const products = await getStoreProducts();

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The Collection"
          title="Shop All Rituals"
          subtitle="Three formulations, one philosophy — pure leaves, brewed with intention."
        />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
