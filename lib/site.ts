/** One place for the facts about Raket that show up across the site. */
export const site = {
  name: "Raket",
  tagline: "Ang raket mo, naka-autopilot na.",
  description:
    "Captions, content calendar, auto-reply at order tracker para sa Filipino creators at online sellers sa Facebook, TikTok at Instagram. Sumali sa waitlist.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Both are public: they show on the privacy page. */
  contactEmail: "raketofficial@gmail.com",
  businessName: "raketofficial",
} as const;

/** Bump this when the privacy policy changes; it is saved with each signup. */
export const PRIVACY_VERSION = "2026-11-23";
