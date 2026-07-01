import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProducts } from "@/lib/products";
import { getStoreProductBySlug } from "@/lib/woocommerce";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductTabs } from "@/components/product/ProductTabs";
import { AddToCartBar } from "@/components/product/AddToCartBar";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ProductJsonLd } from "@/components/seo/ProductJsonLd";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { getStoreProducts } from "@/lib/woocommerce";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} — ${product.tagline}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} — ${product.tagline}`,
      description: product.shortDescription,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);
  if (!product) notFound();

  const related = (await getStoreProducts()).filter((p) => p.slug !== slug);

  return (
    <div className="pb-24">
      <ProductJsonLd product={product} />
      <FaqJsonLd faqs={product.faqs} />

      <div className="mx-auto max-w-7xl px-6 pt-32">
        <div className="grid gap-14 md:grid-cols-2 md:gap-20">
          <ProductGallery product={product} />

          <div>
            <span
              className="text-xs tracking-[0.3em] uppercase"
              style={{ color: product.accentColor }}
            >
              {product.positioning}
            </span>
            <h1 className="mt-4 font-heading text-4xl leading-tight text-cream md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 font-heading text-lg italic text-cream/55">
              {product.tagline}
            </p>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/65">
              {product.shortDescription}
            </p>

            <div className="mt-8">
              <AddToCartBar product={product} />
            </div>

            <p
              className="mt-10 font-heading text-lg italic"
              style={{ color: product.accentColor }}
            >
              &ldquo;{product.brandLine}&rdquo;
            </p>
          </div>
        </div>

        <div className="mt-20">
          <ProductTabs product={product} />
        </div>
      </div>

      <div className="mt-8">
        <RelatedProducts products={related} />
      </div>
    </div>
  );
}
