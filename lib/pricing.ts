export type Plan = {
  name: string;
  blurb: string;
  /** Pesos per month. Leave null until the real price is decided. */
  price: number | null;
  items: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Starter",
    blurb: "Para sa nagsisimula pa lang mag-\u2060post.",
    price: null,
    items: ["Caption at hashtag generator", "30-day content calendar"],
  },
  {
    name: "Seller",
    blurb: "Para sa may araw-araw na “HM po?” at orders.",
    price: null,
    featured: true,
    items: ["Lahat ng nasa Starter", "Comment-to-DM at FAQ auto-reply", "Inquiry at order tracker"],
  },
  {
    name: "Pro",
    blurb: "Para sa seryosong creator o lumalaking page.",
    price: null,
    items: ["Lahat ng nasa Seller", "Video repurposing", "Lingguhang report", "Kami na ang mag-setup"],
  },
];
