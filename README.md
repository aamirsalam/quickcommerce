# Kora (quickcommerce), phase 1

A demo of a multi-seller marketplace for an Indian client. "Kora" is a placeholder brand.
Everything runs on demo data in memory; nothing is saved, sent or charged.

- Design: `docs/superpowers/specs/2026-12-10-marketplace-design.md`
- Phase 1 plan: `docs/superpowers/plans/2026-12-10-phase1-storefront.md`
- Visual brief: `docs/design-brief.md`

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Use the **Demo** bar at the bottom to switch between shopper, any seller and the admin (store owner). "Reset demo" puts the data back.

## Checks

```
npm test          # unit tests (Vitest)
npm run lint
npm run e2e       # builds, starts on port 3100 and runs the Playwright smoke tests
```

## What is where

| Path | What it is |
|---|---|
| `lib/commerce/` | The only data layer. Every screen reads and writes through it. Phase 2 swaps its insides for Medusa. |
| `lib/format.ts`, `lib/validate.ts` | Rupee and GST maths, pincode, mobile and GSTIN checks. |
| `app/` | Store pages, sign in/up, `seller/` and `admin/` areas. |
| `components/` | Shared UI. Plain CSS with tokens in `app/tokens.css`. |
| `e2e/` | Playwright smoke tests (mobile Chrome). |

## Not built yet (phase 2)

Real sign-in, Medusa, payments (Razorpay), delivery partner, WhatsApp notifications, photo uploads. Pincode check is a stand-in: pincodes starting with 6 deliver.
