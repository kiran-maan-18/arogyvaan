export const SITE_NAME = "AROGYVAN";
export const SITE_TAGLINE = "Wellness & Naturally";
export const SITE_PHILOSOPHY =
  "Ancient Ayurvedic rituals crafted for modern lifestyles.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://arogyvan.com";

export const NAV_LINKS = [
  { label: "Rituals", href: "/products" },
  { label: "Slim Ritual", href: "/products/slim-ritual" },
  { label: "Shakti Bloom", href: "/products/shakti-bloom" },
  { label: "Daily Reset", href: "/products/daily-reset" },
  { label: "Our Story", href: "/about" },
] as const;

export const BRAND_COLORS = {
  primary: "#2B4D3A",
  gold: "#C9A84C",
  cream: "#F7F2E8",
  background: "#0D121C",
} as const;
