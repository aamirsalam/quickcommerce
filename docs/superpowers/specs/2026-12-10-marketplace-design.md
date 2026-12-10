# Marketplace for an Indian client: design

Date: 10 Dec 2026 · Status: draft, waiting for Aamir's approval

## Intent

A marketing company in India may become a client. They want an online store. Nothing is signed yet. Durlin wants to start on the basic structure now, so there is something real to show while talks continue, and refine it once the client's needs are clearer.

It is a **multi-seller marketplace**, not a single shop. The owner posts products. Other people (resellers, or any other category the owner defines) apply for a seller profile. The admin verifies the profile, and from then on that seller can post products and sell.

Two rules carry equal weight:
1. **Engineering standards.** Built properly underneath: typed, tested, fast, secure, easy to extend.
2. **A non-technical admin can run it.** The owner manages sellers, products and orders without help.

## Who uses it

| Role | What they do |
|---|---|
| Shopper | Browse, search, check pincode delivery, sign in, add to cart. (Checkout comes later; see Payments.) |
| Seller | Apply (name, business, category, GSTIN, phone), wait for approval, then add and manage their own products and see their own orders. |
| Admin (owner) | Approve or reject seller applications, manage seller categories, post their own products, oversee all products and orders. |

## Goals
- A storefront that feels calm and spacious, in the spirit of Apple's online store and Muji: lots of white space, large product photos, few words, no clutter.
- Mobile first. Fast on a mid-range Android phone over patchy 4G.
- Seller onboarding with admin verification.
- An admin area that a non-technical owner understands at first sight.
- A clean slot for payments, so either payment model can be added later without rework.

## Non-goals (for now)
- Payments and checkout. On hold until the buyer side is clearer.
- Shipping integrations, invoices, returns workflow, seller payouts.
- Hindi or Malayalam. English only, but no text hardcoded into components so other languages can be added.
- A native mobile app.

## Anti-goals (failure even if it works)
- Looking like Meesho or any other existing store. Meesho is a reference for marketplace *features* only.
- An admin full of settings and jargon the owner has to call us about.
- A heavy storefront that is slow on a budget phone.
- Sellers seeing each other's orders, customers or sales.
- Invented numbers, reviews or testimonials in demo content.

## Constraints
- Client is in India: prices in ₹, GST shown on products (rate and HSN code), seller GSTIN collected at application, pincode delivery check, cash on delivery expected later, WhatsApp as the main contact channel.
- No restriction on hosting or stack, so this does not follow the Durlin sites' static Cloudflare setup.
- Client name, brand and product range are unknown. Phase 1 uses a fictional demo store (see Decisions).

## Approaches considered

| Approach | Trade-off |
|---|---|
| **A. WordPress + WooCommerce + Dokan/WCFM** | Fastest to a working seller flow; familiar admin; official Razorpay plugin. But a stack of third-party plugins, constant patching, slow under load, and the Apple/Muji look fights the plugin styling. Weakest on engineering standards. |
| **B. Medusa (open-source commerce engine) + custom Next.js storefront** ← **chosen** | Medusa handles products, cart, orders, stock and customers properly, has a documented marketplace setup, and takes payment providers as modules. Storefront fully ours. Needs a small server and database (about ₹1–2k a month to start). Razorpay plugin for Medusa is community-built; may need our own integration later. |
| C. Fully custom (Next.js + Supabase) | Full control, admin exactly fitted. But we would rebuild cart, orders, stock and returns, which B already solves. |
| Shopify (dropped) | No built-in multi-seller support; marketplace apps cost monthly and limit control. |

Aamir chose **B** on 10 Dec 2026.

## How it is built

Two phases.

### Phase 1: storefront and screens with demo data (now)
Something to show the client. One Next.js app (App Router, TypeScript), three areas:

- **Store** (`/`): home, category listing, search results, product page (photos, ₹ price incl. GST, seller name, pincode check), cart. The checkout button shows a clear "coming soon" state.
- **Sign in / sign up**: screens only.
- **Seller** (`/seller`): application form, "waiting for approval" state, product list, add/edit product, own orders.
- **Admin** (`/admin`): seller applications queue (approve / reject with reason), sellers list, seller categories, all products, all orders.

All data comes through **one data layer** (`lib/commerce/`) with typed functions (`getProducts`, `getSellerApplications`, `approveSeller`, …). In phase 1 it reads local demo data. In phase 2 the same functions call Medusa, and no screen changes.

A small **demo role switcher** (Shopper / Seller / Admin) replaces real login in phase 1 and is clearly labelled as a demo.

### Phase 2: connect Medusa (after the client is clearer)
- Medusa v2 backend with Postgres, following Medusa's marketplace recipe (a Seller module linked to products and orders).
- Real customer and seller login.
- Data layer switched to Medusa.
- Payments added as a Medusa payment module once the model is decided (platform collects and pays sellers, or sellers paid directly; Razorpay; COD).
- WhatsApp notifications for seller approval and orders.

Payment effort, rough estimates (10 Dec 2026):
- **Platform collects, single Razorpay account** (UPI, cards, netbanking through Razorpay Checkout): a Medusa payment provider (create order, verify signature, capture, refund, webhook). About 3–5 days including tests.
- **Platform collects and splits to sellers (Razorpay Route)**: per-seller linked accounts with KYC, transfers, holds, refund reversals. About 2–3 weeks, and Razorpay has to approve Route for the client's business. GST collection at source is an accounting duty on top.
- **Plain UPI QR or link with no gateway**: free, but no automatic confirmation; orders are matched by hand. Demo or very early use only.
- The Razorpay account is the client's (registered business and KYC), not Durlin's.

## Decisions

Aamir decided:
- Multi-seller marketplace; sellers verified by the admin before they can post.
- Approach B (Medusa + Next.js).
- Style leans on Apple's online store and Muji.
- Payments on hold.
- Client is in India.

My calls (Aamir can override):
- Once a seller is approved, their products go live without per-product approval. (Matches "verified, then can start posting".) The admin can still hide any product.
- Seller categories are a list the admin edits, not fixed in code.
- Seller dashboard and the simple admin screens live in the Next.js app, not inside Medusa's own admin. Medusa's admin is generic and its multi-seller support is not built in; our screens show only what the owner needs. Medusa's admin stays available to Durlin for deep settings in phase 2.
- Phase 1 demo store: a fictional brand, **"Kora"** (placeholder), selling everyday home goods, kitchen and clothing, in a neutral palette (warm off-white, near-black text, one muted accent). Swapped for the client's brand once known.
- Styling: plain CSS with design tokens (CSS custom properties). No UI framework, to keep the storefront light.
- Quality bar: WCAG 2.2 AA (visible focus, labels, contrast); storefront JS under ~150 KB gzipped; product images served responsive (`next/image`); reduced motion respected.
- Tests: Vitest for the data layer and price/GST formatting; one Playwright smoke test that walks shopper browse → product → cart, seller apply, admin approve.
- Code lives in the GitHub repo `aamirsalam/quickcommerce` (branch `main`).

## Left to the builder
- Page layouts and component breakdown, within the style and quality bar above.
- Demo product photos (royalty-free or generated, nothing that implies a real brand).
- Exact demo data shape, as long as it maps cleanly to Medusa's product, variant, customer and order models.

## Open questions for the client (not blocking phase 1)
- What do they sell, and who are the sellers likely to be?
- Brand name, logo, colours.
- Payment model (platform collects vs sellers paid directly), COD, commission.
- Whether the owner wants to approve individual products as well as sellers.
