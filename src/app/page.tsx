import { HeroSection } from "@/components/sections/HeroSection";
import { ChooseRitualSection } from "@/components/sections/ChooseRitualSection";
import { ProductStorySection } from "@/components/sections/ProductStorySection";
import { IngredientExperience } from "@/components/sections/IngredientExperience";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ChooseRitualSection />
      {products.map((product, i) => (
        <ProductStorySection key={product.id} product={product} reverse={i % 2 === 1} />
      ))}
      <IngredientExperience />
      <PhilosophySection />
    </>
  );
}
