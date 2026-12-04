# Project Brief — Social Media Assistant for Creators & Online Sellers (PH)

> Put this file in the root of the project. Claude: read this whole file before doing anything, then follow "How to work with me" at the bottom.

## 1. What we're building

A web app (SaaS) that saves Filipino content creators and online sellers time on repetitive social media work across Facebook, TikTok and Instagram. Plus a landing page that sells it.

**Name:** **Raket** — tagline: *"Ang raket mo, naka-autopilot na."*

### ✅ Approved design decisions (Phase 1)
- **Theme:** dark mode
- **Palette:** Ink Black `#0B0B0F` (base), Charcoal `#17171E` (surface), **Acid Lime `#C6FF3D` (primary)**, Hot Coral `#FF5A4E` (accent, use sparingly), Cream `#F5F0E6` (text), Ash `#8A8A94` (muted)
- **Fonts:** Unbounded (headlines) + DM Sans (body), Google Fonts
- **3D hero:** dark stage, glossy black phone slowly rotating, lime-glowing screen with a caption typing itself; orbiting clay objects (chat bubble "HM?", calendar block, price tag, play button, heart) in lime/coral; coral rim light; soft floor reflection; subtle cursor/tilt parallax; on scroll, objects fly into their feature sections; static image fallback on low-end devices.

**Target users:** small online sellers, solo creators, small business pages in the Philippines. Mostly on mobile. Not very technical.

## 2. Features (the product)

Each feature solves one pain point. Use these pain points in the landing page copy.

| Feature | Pain point it solves |
|---|---|
| Caption & hashtag generator — one input, captions for FB, TikTok, IG in the creator's own voice | "Ubos oras ko sa pag-isip ng caption." |
| 30-day content calendar based on their niche | "Wala akong maisip na i-post." |
| Video repurposing — transcript → clip ideas with timestamps, hooks, captions | "Sayang ang mahabang content ko." |
| Comment-to-DM + FAQ auto-reply (HM? / pa-link / shipping) | "Nawawala ang benta dahil late ako mag-reply." |
| Inquiry & order tracker — DM orders collected in one table | "Nagkakagulo ang orders ko." |
| Weekly performance report — plain-language summary | "Hindi ko alam kung ano ang gumagana." |

**Pricing tiers** (prices are placeholders — ask me):
- **Starter** — captions + content calendar
- **Seller** — Starter + auto-reply + order tracker
- **Pro** — everything + repurposing + weekly report + done-for-you setup

## 3. Tech stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **3D / motion:** React Three Fiber + @react-three/drei for 3D, Framer Motion (or GSAP ScrollTrigger) for scroll animation
- **Backend / DB / auth / storage:** Supabase
- **AI:** build a small provider-agnostic layer (`lib/ai/`) with one interface and two adapters:
  - Gemini (free tier) for development and demos with fake data only
  - Claude API (paid) for production with real customer data
  - Switch by env variable (`AI_PROVIDER=gemini|claude`). Never send real customer personal data to a free tier.
- **Social APIs:** Meta Graph API (FB/IG comments + DMs, needs app review), TikTok Content Posting API (needs approval). ManyChat as a temporary fallback for comment-to-DM.
- **Automations:** n8n (self-hosted) for the order tracker and weekly reports
- **Payments:** PayMongo (GCash, Maya, cards, recurring subscriptions)
- **Email:** Resend
- **Analytics:** Google Analytics or Plausible
- **Hosting:** Netlify (free tier allows commercial use). Not Vercel Hobby — it's non-commercial only.

## 4. Landing page — sections

1. **Hero** — one-line promise (e.g. "Bawasan ang 10 oras kada linggo sa social media"), sub-line, primary CTA button, 3D visual
2. **Problem** — the pain points above, written so the reader thinks "ako 'to"
3. **Features** — each with the *result*, not just a description
4. **Demo** — short video or before/after (placeholder slot for now)
5. **Pricing** — 3 tiers, highlight Seller as most popular
6. **Testimonials** — slot only. **Do not invent testimonials, names, photos, or numbers.** Leave clearly marked placeholders until I give real ones from beta users.
7. **FAQ** — "Safe ba ang account ko?", "Kailangan ko bang marunong mag-code?", "Pwede bang GCash?", "Pwede ko bang i-cancel anytime?"
8. **Final CTA** — waitlist form (Phase 1), later checkout (PayMongo)

**Copy language:** conversational English with natural Taglish where it hits harder. Short sentences. No corporate buzzwords.

## 5. Design direction — NOT AI slop

I want it to look designed by a real studio, with some 3D and visuals that stop the scroll.

**Banned (these scream "AI template"):**
- Purple-to-blue gradients, gradient text everywhere
- Generic Inter/Roboto-only typography
- Rows of identical rounded cards with an emoji or Lucide icon on top
- Glassmorphism everything, floating blurry blobs as the only decoration
- Fake dashboards with lorem metrics, stock photos of people pointing at laptops
- "Unlock your potential" / "Supercharge" / "Revolutionize" copy

**Do this instead:**
- **Concept:** "Pinoy pop, made tactile." Bold, warm, playful but premium. Think of the confidence of jeepney art and sari-sari store signage, translated into clean modern design — inspiration, not literal clip-art.
- **3D hero:** a phone in soft clay/plastic material, slowly rotating, with 3D objects orbiting it that represent the features (chat bubble, calendar block, price tag, play button, little heart). Reacts subtly to cursor/tilt (gyroscope on mobile if possible). Soft studio lighting, real shadows.
- **Scroll moments:** as you scroll, the 3D objects break off and land in their feature sections. One "before vs after" moment: messy pile of DMs → neatly sorted order table.
- **Palette:** pick one confident, unexpected palette (e.g. deep ink + mango yellow + coral + cream) and propose it to me before building. Lots of contrast.
- **Type:** one characterful display font (big, tight, expressive headlines) + one clean readable body font, from Google Fonts. Propose a pairing.
- **Layout:** break the grid sometimes — overlapping elements, oversized headlines, asymmetric sections. Not every section centered.
- **Micro-interactions:** buttons with physical "press" feel, hover states that move things, a fun custom cursor on desktop only.

**Non-negotiables:**
- **Mobile-first.** Most visitors are on mid-range Android phones on mobile data.
- **Performance:** lazy-load the 3D scene, show a static image fallback on low-end devices / slow connections / while loading. Keep Lighthouse performance ≥ 85 on mobile.
- Respect `prefers-reduced-motion`.
- Accessible: real contrast, keyboard navigable, alt text.

## 6. Rules

- Only use official platform APIs. No auto-follow, auto-like, scraping, or fake engagement — it gets client accounts banned.
- Label AI-generated content where Meta/TikTok rules require it.
- Comply with the PH Data Privacy Act: privacy policy page, consent on forms, store only what we need.
- Secrets in `.env.local` only, never committed. Provide `.env.example`.

## 7. Build phases

- **Phase 1 — Landing page + waitlist** (Supabase table for emails). Deploy to Netlify.
- **Phase 2 — MVP app:** auth, caption generator, content calendar, AI provider layer.
- **Phase 3 — Payments:** PayMongo subscriptions for the 3 tiers, free trial for 3–5 beta users.
- **Phase 4 — Integrations:** Meta auto-reply + order tracker, TikTok scheduling, weekly report via n8n + Resend.

## How to work with me

- I'm a beginner. Explain what you did in short, plain language after each step, and tell me exactly what I need to run or set up (accounts, API keys).
- **Start with Phase 1 only.** Name, palette, fonts and 3D hero are already approved (see section 1) — build with those.
- After each phase, stop and let me review before moving on.
