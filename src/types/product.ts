export type ProductAccent = "slim" | "bloom" | "reset";

export interface ProductIngredient {
  name: string;
  benefit: string;
  description: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductReview {
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  grams: number;
  price: number;
  compareAtPrice?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  positioning: string;
  brandLine: string;
  accent: ProductAccent;
  accentColor: string;
  accentSoft: string;
  targetAudience?: string;
  shortDescription: string;
  story: string;
  benefits: string[];
  ingredients: ProductIngredient[];
  howToUse: string[];
  faqs: ProductFaq[];
  reviews: ProductReview[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
}
