"use client";

import { Button } from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollAnimation";

export function PhilosophySection() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 30 });

  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.12), transparent 60%)",
        }}
      />
      <div
        ref={ref}
        className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center"
      >
        <span className="text-xs tracking-[0.35em] text-gold uppercase">
          Our Philosophy
        </span>
        <p className="mt-6 font-heading text-3xl leading-snug text-balance text-cream italic md:text-5xl">
          Ancient Ayurvedic rituals, crafted for modern lifestyles.
        </p>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/60">
          Every AROGYVAN blend is rooted in centuries-old botanical wisdom and
          finished for the pace of contemporary life — no shortcuts, no
          synthetic fillers, just pure leaves brewed with intention.
        </p>
        <Button href="/about" variant="outline" className="mt-10">
          Our Story
        </Button>
      </div>
    </section>
  );
}
