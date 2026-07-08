# aedifactor

A premium done-for-you launch and website studio landing page — built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Supabase.

**You do the work that actually matters. We’ll handle the boring bit.**

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — custom ivory/charcoal/gold design system
- **Framer Motion** — subtle entrance animations
- **Supabase** — internal quote-request storage (anon insert-only via RLS; never mentioned on the customer-facing site)
- **Lucide** — icons
- Deployed on **Vercel**

## Local setup

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev
```

Open http://localhost:3000.

The site runs without Supabase configured — the quote builder will show a friendly error on submit and log a warning to the console until the env vars are set.

> Note: don't run `npm run build` while `npm run dev` is running — they share the `.next` directory and the dev server's chunks get clobbered. Stop the dev server first (and restart it after).

## Supabase setup (internal storage)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the contents of [`supabase/schema.sql`](supabase/schema.sql). This creates the `leads` table (internal name only — the UI calls them quote requests) with Row Level Security allowing **insert-only** access for anonymous visitors.
3. Copy your **Project URL** and **anon public key** from *Project Settings → API* into `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

> Never put the service role key in this project. The frontend only needs the anon key.

## Deploying to Vercel

1. Push this repo to GitHub/GitLab.
2. Import it at [vercel.com/new](https://vercel.com/new) — Next.js is auto-detected, no build settings needed.
3. Add the environment variables from `.env.example` under *Project → Settings → Environment Variables*.
4. Deploy. Every push to `main` redeploys automatically.

## Editing content

Almost all copy lives in data arrays, so non-layout edits never touch markup:

| What | Where |
| --- | --- |
| Brand, tagline, nav links, contact placeholders | [`lib/constants.ts`](lib/constants.ts) |
| Social proof metric | [`lib/constants.ts`](lib/constants.ts) + `NEXT_PUBLIC_SHOW_CUSTOMER_METRIC` |
| Testimonials | [`lib/constants.ts`](lib/constants.ts) (`TESTIMONIALS`) |
| Quote builder features & prices | [`lib/quoteLogic.ts`](lib/quoteLogic.ts) (`FEATURES`, `BASE_PRICE`, `EXTRA_PAGE_PRICE`) |
| FAQ | [`components/FAQ.tsx`](components/FAQ.tsx) (`FAQS`) |

### Quote builder pricing

Every build starts from a ₹25,000 base. Each feature tile in `lib/quoteLogic.ts` adds its price to the live estimate. Features marked `doEverything: true` are auto-selected by the “I don’t know what I want — help me do everything” path (currently totalling ₹1,02,500). Features marked `custom: true` switch the headline to “Custom quote recommended”.

### Testimonials (important)

The current `TESTIMONIALS` entries are **placeholder marketing copy** written in-house. Replace them with real, permissioned client stories before running heavy paid ads.

### Social proof metric

By default the hero shows: *“Built for ambitious founders, creators, and growing businesses.”* A customer-count metric is defined in `lib/constants.ts` but **only displays when** `NEXT_PUBLIC_SHOW_CUSTOMER_METRIC=true`. Do not enable it without a real proof source.

## Analytics events

Event hooks are wired but no provider is connected. `lib/analytics.ts` pushes to `window.dataLayer`, so adding Google Tag Manager (or GA4/Meta Pixel via GTM) requires zero component changes. Events fired:

- `cta_click` — every CTA, with `location` + `label`
- `quote_form_started` — first interaction with the quote builder
- `quote_form_submitted` — with `estimated_total` + `do_everything`

## Project structure

```
app/
  layout.tsx          # fonts, SEO metadata
  page.tsx            # landing page composition
  thank-you/page.tsx  # standalone thank-you page (builder shows inline success)
components/           # one component per section (QuoteAgent.tsx = quote builder)
lib/
  constants.ts        # editable copy, nav, testimonials, social proof
  quoteLogic.ts       # quote builder pricing + do-everything trigger
  supabase.ts         # internal quote-request storage
  analytics.ts        # analytics event hooks
types/lead.ts         # quote request + form types
supabase/schema.sql   # internal storage table + RLS
```
