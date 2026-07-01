import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Leaf, Target, Eye, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "AROGYVAN was born from a simple belief — that ancient Ayurvedic wisdom, thoughtfully reformulated, can meet the pace of modern life. Discover our mission, vision, and wellness philosophy.",
};

const PILLARS = [
  {
    icon: Target,
    title: "Mission",
    body: "To make Ayurvedic wellness an effortless daily ritual — accessible, honest, and genuinely enjoyable — for a generation that has little patience for complicated routines.",
  },
  {
    icon: Eye,
    title: "Vision",
    body: "A world where wellness isn't a trend to chase but a rhythm you live in — where every cup poured is a small return to balance.",
  },
  {
    icon: Sparkles,
    title: "Philosophy",
    body: "We believe in pure leaves over processed powders, in slow formulation over fast claims, and in rituals that respect both ancient wisdom and modern schedules.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="relative overflow-hidden px-6 pt-40 pb-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,168,76,0.14),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl">
          <span className="text-xs tracking-[0.35em] text-gold uppercase">
            Our Story
          </span>
          <h1 className="mt-6 font-heading text-5xl leading-tight text-balance text-cream md:text-6xl">
            Ancient Ayurveda,
            <br />
            <span className="italic text-gold">for modern lifestyles.</span>
          </h1>
          <p className="mt-8 text-base leading-relaxed text-cream/65 md:text-lg">
            AROGYVAN began with a question we couldn&apos;t shake: why does
            wellness so often feel like one more thing to manage? Ayurveda
            has offered answers for thousands of years — in leaves, roots,
            and rituals passed quietly through generations. We set out to
            reformulate that wisdom for the way we actually live now: busy,
            distracted, but still reaching for something honest. Three teas,
            three rituals, one philosophy — pure leaves, pure life.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-3xl border border-cream/10 bg-bg-elevated p-8"
            >
              <pillar.icon className="h-8 w-8 text-gold" strokeWidth={1.3} />
              <h3 className="mt-5 font-heading text-2xl text-cream">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-bg-elevated py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="How We Formulate"
              title="Nothing Hidden, Nothing Synthetic"
              align="left"
            />
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-cream/60">
              Every AROGYVAN blend starts with a short, honest ingredient
              list — whole-leaf botanicals sourced with care, blended in
              small batches, and never diluted with fillers or artificial
              sweeteners. If we can&apos;t pronounce it, it doesn&apos;t go
              in the pouch.
            </p>
            <Button href="/products" className="mt-8">
              Explore The Rituals
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Whole-Leaf Sourced", "Small-Batch Blended", "Zero Fillers", "Lab Tested"].map(
              (label) => (
                <div
                  key={label}
                  className="flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-cream/10 p-4 text-center"
                >
                  <Leaf className="h-6 w-6 text-primary-light" strokeWidth={1.3} />
                  <p className="text-xs tracking-wide text-cream/70 uppercase">
                    {label}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
