import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "slim-ritual",
    slug: "slim-ritual",
    name: "Slim Ritual",
    tagline: "Your Daily Wellness Ritual",
    positioning: "Weight Management Tea",
    brandLine: "Pure Leaves. Pure Life.",
    accent: "slim",
    accentColor: "#C9A84C",
    accentSoft: "#D9BD7A",
    shortDescription:
      "A gently bitter, citrus-bright infusion built to support metabolism, digestion, and a lighter everyday rhythm.",
    story:
      "Slim Ritual begins where willpower ends. Steeped from green tea and Garcinia Cambogia, brightened with ginger and lemongrass, and rounded off with cinnamon and lotus leaf, it was formulated for the quiet moments before breakfast and after dinner — a ritual, not a resolution. Every cup is a small act of discipline dressed as a small act of pleasure.",
    benefits: [
      "Supports a healthy metabolism",
      "Aids digestion after meals",
      "Encourages gentle detox and cleanse",
      "Supports a sustainably healthy lifestyle",
    ],
    ingredients: [
      {
        name: "Green Tea",
        benefit: "Metabolism support",
        description:
          "Rich in catechins and a touch of natural caffeine, green tea is the ritual's backbone — waking the body gently while supporting fat oxidation.",
      },
      {
        name: "Garcinia Cambogia",
        benefit: "Appetite balance",
        description:
          "A traditional Ayurvedic fruit prized for helping curb cravings and support a balanced relationship with food.",
      },
      {
        name: "Ginger",
        benefit: "Digestive warmth",
        description:
          "Warms the gut, eases bloating, and lends the brew its signature bite.",
      },
      {
        name: "Lemongrass",
        benefit: "Detox & clarity",
        description:
          "A citrus-forward leaf that supports the body's natural detoxification while brightening every sip.",
      },
      {
        name: "Cinnamon",
        benefit: "Blood sugar balance",
        description:
          "Rounds the cup with warmth and sweetness while supporting healthy glucose metabolism.",
      },
      {
        name: "Lotus Leaf",
        benefit: "Gentle cleanse",
        description:
          "An ancient Ayurvedic leaf traditionally used to support lipid metabolism and a lighter feeling after meals.",
      },
      {
        name: "Stevia",
        benefit: "Naturally sweet",
        description:
          "A zero-calorie leaf sweetener that rounds off the blend without any refined sugar.",
      },
    ],
    howToUse: [
      "Boil 200ml water and let it cool for 30 seconds off the heat.",
      "Steep one sachet or 1 tsp of loose leaf for 4–5 minutes, covered.",
      "Drink one cup 30 minutes before breakfast and one cup after dinner.",
      "For best results, pair with your daily movement ritual for 21 days.",
    ],
    faqs: [
      {
        question: "When should I drink Slim Ritual?",
        answer:
          "Best enjoyed twice a day — once in the morning before breakfast, and once in the evening after dinner.",
      },
      {
        question: "Does it contain caffeine?",
        answer:
          "Yes, a mild natural caffeine content from green tea — roughly a third of what's in a regular cup of coffee.",
      },
      {
        question: "Is it safe for daily consumption?",
        answer:
          "Yes, Slim Ritual is formulated from food-grade botanicals for daily use. As with any wellness ritual, consult your physician if pregnant, nursing, or on medication.",
      },
      {
        question: "How long until I notice a difference?",
        answer:
          "Most rituals reveal themselves over 3–4 weeks of consistent use, alongside a balanced lifestyle.",
      },
    ],
    reviews: [
      {
        author: "Ananya R.",
        rating: 5,
        title: "Part of my morning now",
        body: "The citrus and cinnamon notes make it genuinely enjoyable to drink — not a chore like other 'diet teas'. I've kept it up for two months.",
        date: "2026-03-14",
      },
      {
        author: "Karan M.",
        rating: 5,
        title: "Noticeably lighter",
        body: "Digestion feels easier and I don't reach for evening snacks as much. Subtle, steady, exactly what a ritual should feel like.",
        date: "2026-02-02",
      },
      {
        author: "Priya S.",
        rating: 4,
        title: "Great taste, real effort",
        body: "Took about a month to notice the difference but the taste alone kept me consistent. Would recommend the 200g pouch.",
        date: "2026-01-11",
      },
    ],
    variants: [
      { id: "slim-100", label: "Ritual Pouch — 100g", grams: 100, price: 549, compareAtPrice: 649 },
      { id: "slim-200", label: "Ritual Pouch — 200g", grams: 200, price: 949, compareAtPrice: 1149 },
    ],
    rating: 4.7,
    reviewCount: 214,
  },
  {
    id: "shakti-bloom",
    slug: "shakti-bloom",
    name: "Shakti Bloom",
    tagline: "Women's Hormonal Wellness Tea",
    positioning: "PCOD & Hormonal Support Tea",
    brandLine: "Rooted In Nature. Made For Her.",
    accent: "bloom",
    accentColor: "#B56B6B",
    accentSoft: "#DBA3A3",
    shortDescription:
      "A rose-hued infusion crafted to support hormonal balance, cycle comfort, and a quieter inner rhythm.",
    story:
      "Shakti means power — the kind that moves in cycles, not straight lines. Shakti Bloom was formulated for the women who feel their hormones as weather: some days clear, some days stormy. Green tea, ginger, lemongrass, cinnamon, and lotus leaf come together in a soft, rounded cup meant to be sipped slowly, ideally with both hands wrapped around the mug.",
    benefits: [
      "Supports hormonal balance",
      "Nurtures overall women's wellness",
      "Eases cycle-related discomfort",
      "Encourages gentle detox and cleanse",
      "Restores a sense of inner balance",
    ],
    ingredients: [
      {
        name: "Green Tea",
        benefit: "Antioxidant support",
        description:
          "A calm, steady base rich in polyphenols that supports the body's natural balance.",
      },
      {
        name: "Ginger",
        benefit: "Cycle comfort",
        description:
          "Traditionally used to ease cramping and support circulation through the month.",
      },
      {
        name: "Lemongrass",
        benefit: "Calm & cleanse",
        description:
          "Lightly sedative and citrus-bright, lemongrass supports detox while soothing the nervous system.",
      },
      {
        name: "Cinnamon",
        benefit: "Hormonal balance",
        description:
          "Used in Ayurveda to support healthy insulin response, which plays closely into hormonal rhythm.",
      },
      {
        name: "Lotus Leaf",
        benefit: "Inner balance",
        description:
          "A gentle, grounding botanical traditionally associated with emotional and physical equilibrium.",
      },
    ],
    howToUse: [
      "Boil 200ml water and let it rest for 30 seconds off the heat.",
      "Steep one sachet or 1 tsp of loose leaf for 5 minutes, covered.",
      "Sip once daily; increase to twice daily during your cycle week.",
      "Best enjoyed slowly, away from screens — this is a ritual for you.",
    ],
    faqs: [
      {
        question: "Can Shakti Bloom help with PCOD symptoms?",
        answer:
          "Shakti Bloom is formulated with botanicals traditionally used to support hormonal balance and cycle comfort. It complements, but does not replace, medical care for PCOD/PCOS.",
      },
      {
        question: "When in my cycle should I drink it?",
        answer:
          "Daily use builds the most benefit, with an extra cup encouraged during your period week for added comfort.",
      },
      {
        question: "Is it suitable during pregnancy?",
        answer:
          "We recommend consulting your doctor before use during pregnancy or while breastfeeding.",
      },
      {
        question: "Does it taste medicinal?",
        answer:
          "No — it's rounded and lightly floral with warm spice notes, closer to a comforting evening tea than a remedy.",
      },
    ],
    reviews: [
      {
        author: "Meera K.",
        rating: 5,
        title: "My cycle's best friend",
        body: "Cramps feel noticeably softer since I started drinking this daily. The rose note is beautiful too.",
        date: "2026-04-02",
      },
      {
        author: "Divya T.",
        rating: 5,
        title: "Calming ritual",
        body: "This has become my 6pm wind-down. Balanced, warm, never bitter.",
        date: "2026-03-21",
      },
      {
        author: "Sneha P.",
        rating: 4,
        title: "Gentle and consistent",
        body: "Took a full cycle to notice the difference, but my mood swings feel steadier now.",
        date: "2026-02-18",
      },
    ],
    variants: [
      { id: "bloom-100", label: "Ritual Pouch — 100g", grams: 100, price: 599, compareAtPrice: 699 },
      { id: "bloom-200", label: "Ritual Pouch — 200g", grams: 200, price: 1049, compareAtPrice: 1249 },
    ],
    rating: 4.8,
    reviewCount: 341,
  },
  {
    id: "daily-reset",
    slug: "daily-reset",
    name: "Daily Reset",
    tagline: "Daily Wellness Tea",
    positioning: "Office Wellness Tea",
    brandLine: "Your Rest Starts With A Cup.",
    accent: "reset",
    accentColor: "#0C2D68",
    accentSoft: "#4D6CB0",
    targetAudience: "Office workers, working professionals, entrepreneurs",
    shortDescription:
      "A crisp, minty infusion for the desk-bound and deadline-driven — clarity, calm, and a clean reset in every cup.",
    story:
      "Built for the nine-to-nine, Daily Reset was designed with the back-to-back-meeting, one-more-email, deadline-tomorrow professional in mind. Moringa and tulsi bring grounded clarity, peppermint sharpens focus, and lemongrass with cinnamon rounds off the edges. It's the pause button disguised as a beverage.",
    benefits: [
      "Supports steady energy",
      "Encourages mental clarity",
      "Aids natural detox",
      "Supports gut health",
      "Grounds you in a daily wellness habit",
    ],
    ingredients: [
      {
        name: "Green Tea",
        benefit: "Steady energy",
        description:
          "A smoother, more sustained lift than coffee — energy without the crash.",
      },
      {
        name: "Moringa",
        benefit: "Nutrient density",
        description:
          "A nutrient-rich leaf traditionally used to support energy and overall vitality through long work days.",
      },
      {
        name: "Lemongrass",
        benefit: "Natural detox",
        description:
          "Bright and citrus-forward, supporting the body's detox pathways cup after cup.",
      },
      {
        name: "Tulsi",
        benefit: "Calm focus",
        description:
          "Holy basil, Ayurveda's most trusted adaptogen, traditionally used to ease stress and sharpen focus.",
      },
      {
        name: "Peppermint",
        benefit: "Mental clarity",
        description:
          "Cool and sharp, peppermint clears the head and settles the stomach after a heavy lunch.",
      },
      {
        name: "Cinnamon",
        benefit: "Gut support",
        description:
          "Warms the blend and supports healthy digestion through long desk hours.",
      },
    ],
    howToUse: [
      "Boil 200ml water and let it cool for 30 seconds off the heat.",
      "Steep one sachet or 1 tsp of loose leaf for 3–4 minutes, covered.",
      "Best enjoyed mid-morning and again mid-afternoon, in place of your second coffee.",
      "Keep a pouch at your desk — this ritual works best when it's within reach.",
    ],
    faqs: [
      {
        question: "Can this replace my coffee?",
        answer:
          "Many of our customers use it as a coffee alternative for the afternoon slump — steadier energy, no jitters, no crash.",
      },
      {
        question: "Is it safe to drink multiple cups a day?",
        answer:
          "Yes, up to 2–3 cups daily is well within a comfortable range for most adults.",
      },
      {
        question: "Does it help with stress at work?",
        answer:
          "Tulsi is a well-studied adaptogen traditionally used to help the body manage everyday stress — many drink it precisely for that reason.",
      },
      {
        question: "What does it taste like?",
        answer:
          "Crisp and minty upfront, with a warm cinnamon finish — refreshing rather than sweet.",
      },
    ],
    reviews: [
      {
        author: "Rohit V.",
        rating: 5,
        title: "Replaced my 4pm coffee",
        body: "No more afternoon crash. The peppermint hit is exactly what I need between meetings.",
        date: "2026-05-09",
      },
      {
        author: "Aisha N.",
        rating: 5,
        title: "Desk essential now",
        body: "I keep a tin at my desk. It's become a genuine ritual between calls — five minutes just for me.",
        date: "2026-04-27",
      },
      {
        author: "Vikram S.",
        rating: 4,
        title: "Clean and functional",
        body: "Tastes great, and I do feel calmer through deadline weeks. Wish it came in a larger pouch.",
        date: "2026-03-30",
      },
    ],
    variants: [
      { id: "reset-100", label: "Ritual Pouch — 100g", grams: 100, price: 529, compareAtPrice: 629 },
      { id: "reset-200", label: "Ritual Pouch — 200g", grams: 200, price: 929, compareAtPrice: 1099 },
    ],
    rating: 4.6,
    reviewCount: 178,
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string): Product[] {
  return products.filter((product) => product.slug !== slug);
}
