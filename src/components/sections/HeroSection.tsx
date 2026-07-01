"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HeroCanvas = dynamic(
  () => import("@/components/three/HeroCanvas").then((m) => m.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(201,168,76,0.15),transparent_60%)]" />
    ),
  },
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef({ value: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "+=120%",
      scrub: 1,
      onUpdate: (self) => {
        progressRef.current.value = self.progress;
      },
    });

    const tl = gsap.timeline({ delay: 0.2 });
    if (headlineRef.current) {
      tl.fromTo(
        headlineRef.current.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.1, stagger: 0.15, ease: "power3.out" },
      );
    }

    return () => {
      trigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0">
          <HeroCanvas progressRef={progressRef} />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg" />

        <div
          ref={headlineRef}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <span className="mb-5 text-xs tracking-[0.35em] text-gold uppercase">
            AROGYVAN · Wellness &amp; Naturally
          </span>
          <h1 className="max-w-4xl font-heading text-5xl leading-[1.05] text-balance text-cream md:text-7xl">
            Wellness Crafted For Every Ritual.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-cream/65 md:text-lg">
            Three rituals.
            <br />
            One purpose.
            <br />
            Better living.
          </p>
          <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href="/products" variant="primary">
              Explore Rituals
            </Button>
            <Button href="/products" variant="outline">
              Shop Collection
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-float text-cream/40">
          <ChevronDown className="h-6 w-6" strokeWidth={1.2} />
        </div>
      </div>
    </section>
  );
}
