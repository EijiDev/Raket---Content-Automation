# Raket

Phase 1: landing page and waitlist. The full plan is in `PROJECT_BRIEF.md`.

## Run it on your computer

```
npm install
npm run dev
```

Open http://localhost:3000. Add `?3d=off` to the address to see the still-image version.

## Turn on the waitlist (Supabase)

1. Make a free project at https://supabase.com.
2. Open **SQL Editor**, paste all of `supabase/migrations/0001_waitlist.sql`, press **Run**.
3. Copy `.env.example` to a new file named `.env.local`.
4. Fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from **Project Settings > API Keys**.
5. Stop and restart `npm run dev`, sign up on the page, and check **Table Editor > waitlist**.

The secret key is like a password. Never share it and never commit `.env.local`.

## Put it online (Netlify)

```
npx netlify-cli login
npx netlify-cli init
npx netlify-cli deploy --build --prod
```

Before the last command, add every value from `.env.local` in Netlify under
**Project configuration > Environment variables**, and set `NEXT_PUBLIC_SITE_URL` to your live address.
If you change one of them later, deploy again.

## Where to change things

| What | File |
|---|---|
| Business name and contact email | `lib/site.ts` |
| Prices and plan contents | `lib/pricing.ts` |
| Testimonials (real ones only) | `components/sections/Testimonials.tsx` |
| Demo video | `components/sections/Demo.tsx` |
| FAQ answers | `components/sections/Faq.tsx` |
| Privacy policy | `app/privacy/page.tsx` (bump `PRIVACY_VERSION` in `lib/site.ts`) |
| Colours and fonts | `app/globals.css`, `app/layout.tsx` |
| 3D scene | `components/three/stage.ts` |

After changing the 3D, re-shoot the still images while `npm run dev` is running:
`npm run stills`, then `npm run share-image`.
