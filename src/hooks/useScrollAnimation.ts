"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface RevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
  stagger?: number;
}

/** Fades + rises the element (or its direct children) into view on scroll via GSAP ScrollTrigger. */
export function useScrollReveal<T extends HTMLElement>(
  options: RevealOptions = {},
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.dataset.staggerChildren
      ? Array.from(el.children)
      : el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: options.y ?? 48 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 1,
          delay: options.delay ?? 0,
          stagger: options.stagger ?? 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: options.start ?? "top 80%",
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
