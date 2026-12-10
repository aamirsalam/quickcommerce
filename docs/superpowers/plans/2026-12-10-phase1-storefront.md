# Phase 1: Storefront, Seller and Admin on Demo Data, Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A clickable, mobile-first multi-seller marketplace (store, seller area, admin area) running on demo data, ready to show the client.

**Architecture:** One Next.js App Router app. Every screen reads and writes through `lib/commerce/` (typed async functions over an in-memory demo store); phase 2 swaps that module's internals for Medusa without touching screens. A cookie-based demo role switcher stands in for login.

**Tech Stack:** Next.js (latest `create-next-app`, App Router, TypeScript, ESLint, no Tailwind), plain CSS with custom-property tokens, Vitest, Playwright. Node 26 / npm 11 on the dev machine.

**Spec:** `docs/superpowers/specs/2026-12-10-marketplace-design.md`

## Global Constraints

- Repo: `aamirsalam/quickcommerce`, branch `main`. App lives at the repo root.
- Prices stored as integer paise, **GST-inclusive**. Display with `en-IN` grouping and `₹`, no decimals when whole (`₹1,299`).
- GST rates allowed: `0 | 5 | 18 | 40` (slabs after the Sept 2025 GST reform). Every product has an HSN code string.
- Mobile first; storefront JS under ~150 KB gzipped (first-load JS for `/` and `/p/[slug]` as reported by `next build`).
- WCAG 2.2 AA: visible focus ring on every control, labelled inputs, contrast AA, `prefers-reduced-motion` respected.
- Colours, spacing and type only from `app/tokens.css`. No UI framework.
- No text hardcoded in components beyond what lives in `lib/copy.ts` (so other languages can be added later).
- Demo store name "Kora" (placeholder). Neutral palette: warm off-white, near-black text, one muted accent.
- No invented reviews, ratings, testimonials or sales numbers in demo content. Demo images: royalty-free or generated, no real brands.
- Style: calm and spacious, in the spirit of Apple's online store and Muji. Must not resemble Meesho or any specific store.
- Checkout button shows a "coming soon" state. No payment code.
- Demo role switcher clearly labelled "Demo".

## Review Focus

1. A pending or rejected seller tries to add a product → refused with a clear message (Task 2 test `createProduct refuses unapproved seller`).
2. Seller A opens seller B's product edit URL or sees B's orders → refused / not listed (Task 2 tests `updateProduct refuses non-owner`, `getOrders filters by seller`; Task 6 checks the edit page returns 404 for non-owners).
3. A shopper opens a hidden product by direct URL → 404 (Task 2 test `getProduct hides hidden products from shoppers`; Task 4 product page uses it).
4. Pincode typed as `68 2001`, `68200`, `abcdef`, `012345` → spaces stripped; invalid ones show a message, no crash (Task 1 tests).
5. Long product titles, long seller names and Hindi text on cards and tables → no overflow or broken layout (Task 4 and Task 7 run /break-ui on the product card and admin tables).

---

### Task 1: Scaffold, tokens, formatting and validation helpers

**Files:**
- Create: app via `npx create-next-app@latest . --ts --app --eslint --no-tailwind --src-dir=false --import-alias "@/*" --use-npm`
- Create: `app/tokens.css`, `lib/format.ts`, `lib/validate.ts`, `lib/copy.ts`
- Create: `vitest.config.ts`, `tests/format.test.ts`, `tests/validate.test.ts`
- Modify: `package.json` scripts: `"test": "vitest run"`, `"e2e": "playwright test"`

**Interfaces:**
- Produces:
  - `formatINR(paise: number): string`
  - `gstPortion(paise: number, rate: GstRate): number` (paise, rounded)
  - `normalizePincode(input: string): string` (strips whitespace)
  - `isValidPincode(input: string): boolean` (after normalising: `^[1-9]\d{5}$`)
  - `normalizeMobile(input: string): string` (strips spaces, dashes, leading `+91`/`91` when 12 digits, leading `0`)
  - `isValidIndianMobile(input: string): boolean` (after normalising: `^[6-9]\d{9}$`)
  - `isValidGSTIN(input: string): boolean` (uppercased: `^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$`; checksum not verified, add a code comment saying so)
  - `type GstRate = 0 | 5 | 18 | 40` exported from `lib/format.ts`

- [ ] **Step 1:** Scaffold the app in the repo root with the command above; add Vitest (`vitest`, `@vitejs/plugin-react`, `vite-tsconfig-paths`) and Playwright (`@playwright/test`) as dev deps.
- [ ] **Step 2: Write failing tests**

```ts
// tests/format.test.ts
expect(formatINR(129900)).toBe('₹1,299');
expect(formatINR(12345650)).toBe('₹1,23,456.50');
expect(formatINR(0)).toBe('₹0');
expect(gstPortion(118000, 18)).toBe(18000);
expect(gstPortion(105000, 5)).toBe(5000);
expect(gstPortion(50000, 0)).toBe(0);

// tests/validate.test.ts
expect(isValidPincode('682001')).toBe(true);
expect(isValidPincode('68 2001')).toBe(true);
expect(isValidPincode('68200')).toBe(false);
expect(isValidPincode('012345')).toBe(false);
expect(isValidPincode('abcdef')).toBe(false);
expect(isValidIndianMobile('+91 99951 10466')).toBe(true);
expect(isValidIndianMobile('09995110466')).toBe(true);
expect(isValidIndianMobile('5995110466')).toBe(false);
expect(isValidGSTIN('32ABCDE1234F1Z5')).toBe(true);
expect(isValidGSTIN('32abcde1234f1z5')).toBe(true);
expect(isValidGSTIN('32ABCDE1234F1X5')).toBe(false);
expect(isValidGSTIN('')).toBe(false);
```

- [ ] **Step 3:** Run `npm test` → FAIL (functions not defined).
- [ ] **Step 4:** Implement the helpers. `formatINR` uses `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })` with 0 fraction digits when `paise % 100 === 0`, otherwise exactly 2.
- [ ] **Step 5:** Write `app/tokens.css` (colour, space, radius, type scale, focus ring, easing) and import it in `app/layout.tsx`; replace the create-next-app home page with a placeholder. Design values come from /build-ui in Task 3, so keep this a minimal neutral set.
- [ ] **Step 6:** Run `npm test` → PASS; `npm run build` → succeeds.
- [ ] **Step 7:** Commit `chore: scaffold Next.js app with formatting and validation helpers`.

### Task 2: Commerce data layer on demo data

**Files:**
- Create: `lib/commerce/types.ts`, `lib/commerce/demo-data.ts`, `lib/commerce/store.ts` (in-memory state), `lib/commerce/index.ts` (public API)
- Test: `tests/commerce.test.ts`

**Interfaces:**
- Consumes: `GstRate`, `isValidGSTIN`, `isValidIndianMobile` (Task 1)
- Produces (all from `@/lib/commerce`, all async):

```ts
type SellerStatus = 'pending' | 'approved' | 'rejected';
interface Category { id: string; slug: string; name: string }
interface SellerCategory { id: string; name: string }
interface Seller { id: string; name: string; businessName: string; sellerCategoryId: string;
  gstin: string; phone: string; status: SellerStatus; rejectionReason?: string; appliedAt: string }
interface ProductImage { src: string; alt: string }
interface Product { id: string; slug: string; title: string; description: string; categoryId: string;
  sellerId: string; pricePaise: number; gstRate: GstRate; hsn: string; images: ProductImage[];
  stock: number; hidden: boolean }
interface OrderItem { productId: string; qty: number; unitPricePaise: number }
interface Order { id: string; sellerId: string; items: OrderItem[];
  status: 'placed' | 'shipped' | 'delivered' | 'cancelled'; placedAt: string; customerName: string; pincode: string }
type SellerApplicationInput = Pick<Seller, 'name' | 'businessName' | 'sellerCategoryId' | 'gstin' | 'phone'>;
type ProductInput = Pick<Product, 'title' | 'description' | 'categoryId' | 'pricePaise' | 'gstRate' | 'hsn' | 'images' | 'stock'>;
class CommerceError extends Error { code: 'not_found' | 'forbidden' | 'invalid' | 'conflict' }

getCategories(): Promise<Category[]>
getProducts(opts?: { categorySlug?: string; query?: string; sellerId?: string; includeHidden?: boolean }): Promise<Product[]>
getProduct(slug: string, opts?: { includeHidden?: boolean }): Promise<Product | null>
getSeller(id: string): Promise<Seller | null>
getSellers(status?: SellerStatus): Promise<Seller[]>
submitSellerApplication(input: SellerApplicationInput): Promise<Seller>   // status 'pending'
approveSeller(id: string): Promise<Seller>
rejectSeller(id: string, reason: string): Promise<Seller>
getSellerCategories(): Promise<SellerCategory[]>
addSellerCategory(name: string): Promise<SellerCategory>
renameSellerCategory(id: string, name: string): Promise<SellerCategory>
removeSellerCategory(id: string): Promise<void>
createProduct(sellerId: string, input: ProductInput): Promise<Product>
updateProduct(id: string, sellerId: string | null, input: Partial<ProductInput>): Promise<Product> // null = admin
setProductHidden(id: string, hidden: boolean): Promise<Product>
getOrders(opts?: { sellerId?: string }): Promise<Order[]>
resetDemoData(): void   // tests and the demo "reset" button
```

Demo data: the owner as seller `owner` (approved, business "Kora"), 3 more approved sellers, 2 pending, 1 rejected; seller categories Reseller, Maker, Brand; store categories Home, Kitchen, Clothing, Bath; ~24 products spread across sellers (one hidden); ~8 orders across sellers. Include one product with a 90+ character title and one with a Hindi title for Review Focus 5.

State lives on `globalThis` so it survives Next dev hot reloads. Add the comment: `// shortcut: in-memory demo state, lost on server restart; replaced by Medusa in phase 2`.

- [ ] **Step 1: Write failing tests** (call `resetDemoData()` in `beforeEach`)

```ts
test('getProducts excludes hidden by default', ...)        // hidden demo product absent; present with includeHidden
test('getProducts filters by category and query', ...)    // query is case-insensitive on title
test('getProduct hides hidden products from shoppers', ...) // null by default, product with includeHidden
test('submitSellerApplication validates input', ...)      // bad GSTIN → CommerceError code 'invalid'; bad phone → 'invalid'; unknown sellerCategoryId → 'invalid'
test('new application is pending', ...)
test('rejectSeller requires a reason', ...)               // '' and '   ' → 'invalid'; stores trimmed reason
test('createProduct refuses unapproved seller', ...)      // pending and rejected → 'forbidden'
test('createProduct validates input', ...)                // pricePaise <= 0, non-integer, stock < 0, empty title → 'invalid'
test('updateProduct refuses non-owner', ...)              // other seller → 'forbidden'; null (admin) allowed
test('getOrders filters by seller', ...)                  // every returned order has that sellerId
test('removeSellerCategory refuses category in use', ...) // → 'conflict'; unused → removed
test('addSellerCategory rejects blank and duplicate names', ...) // case-insensitive duplicate → 'conflict'
```

- [ ] **Step 2:** Run `npm test` → FAIL.
- [ ] **Step 3:** Implement types, demo data, store and API. Product slugs are unique; `createProduct` derives slug from title and appends `-2`, `-3` on collision.
- [ ] **Step 4:** Run `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: commerce data layer with demo data`.

### Task 3: Design direction, app shell and demo role switcher (via /build-ui)

**Files:**
- Modify: `app/tokens.css`, `app/layout.tsx`, `lib/copy.ts`
- Create: `lib/role.ts`, `components/Header.tsx`, `components/Footer.tsx`, `components/RoleSwitcher.tsx`, `components/RoleGate.tsx`
- Create: `.claude/launch.json` (`npm run dev`, port 3000)
- Test: `tests/role.test.ts`

**Interfaces:**
- Produces:
  - `type DemoRole = { role: 'shopper' } | { role: 'seller'; sellerId: string } | { role: 'admin' }`
  - `parseRole(cookie: string | undefined): DemoRole` (unknown/missing → shopper)
  - `getRole(): Promise<DemoRole>` (reads cookie `demo_role`, server only)
  - `setRole` server action
  - `<RoleGate allow={['admin']}>` renders children, or a calm "Switch to Admin in the demo bar to see this" panel

- [ ] **Step 1:** Run /build-ui with the spec's style brief (calm, spacious, Apple store / Muji spirit, mobile first, neutral Kora palette) to settle tokens: palette, type pairing, spacing scale, radius, motion. Record the choices at the top of `app/tokens.css`.
- [ ] **Step 2: Write failing test:** `parseRole('seller:s-maker-1')` → `{ role: 'seller', sellerId: 's-maker-1' }`; `parseRole('admin')` → admin; `parseRole(undefined)`, `parseRole('root')`, `parseRole('seller:')` → shopper.
- [ ] **Step 3:** Run `npm test` → FAIL. Implement `lib/role.ts`. Run → PASS.
- [ ] **Step 4:** Build header (logo, categories, search, cart count, account), footer, and a slim bottom "Demo" bar with the role switcher (Shopper / each approved and pending seller / Admin).
- [ ] **Step 5:** `preview_start` → check the shell at 375px and 1280px, keyboard-only focus order, no console errors.
- [ ] **Step 6:** Commit `feat: design tokens, app shell and demo role switcher`.

### Task 4: Store pages (via /build-ui)

**Files:**
- Create: `app/page.tsx` (home), `app/c/[slug]/page.tsx` (category), `app/search/page.tsx`, `app/p/[slug]/page.tsx` (product), `app/cart/page.tsx`
- Create: `components/ProductCard.tsx`, `components/ProductGallery.tsx`, `components/PincodeCheck.tsx`, `components/CartProvider.tsx`
- Create: `lib/cart.ts`; Test: `tests/cart.test.ts`

**Interfaces:**
- Consumes: `getProducts`, `getProduct`, `getCategories`, `getSeller` (Task 2); `formatINR`, `gstPortion`, `isValidPincode`, `normalizePincode` (Task 1)
- Produces:
  - `type CartLine = { productId: string; qty: number }`
  - `cartReducer(lines: CartLine[], action: { type: 'add'; productId: string; stock: number } | { type: 'setQty'; productId: string; qty: number; stock: number } | { type: 'remove'; productId: string }): CartLine[]`
  - `useCart()` from `CartProvider` (persists to `localStorage` key `kora_cart`)

Demo serviceable pincodes: any valid pincode starting `6` (Kerala/Tamil Nadu region) is "Delivers in 3–5 days"; other valid ones "Delivery not available yet". Keep the rule in `lib/copy.ts`-adjacent config, not inside the component.

- [ ] **Step 1: Write failing cart tests:** adding twice gives qty 2; qty never exceeds `stock`; `setQty` to 0 removes the line; adding a product with `stock: 0` changes nothing.
- [ ] **Step 2:** Run → FAIL. Implement `lib/cart.ts`. Run → PASS.
- [ ] **Step 3:** Build the pages with /build-ui. Product page: gallery, title, price "incl. GST" with the GST portion, HSN, seller business name, pincode check, add to cart. Hidden or missing product → `notFound()`. Cart: lines, quantities, total, checkout button in "Checkout is coming soon" state.
- [ ] **Step 4:** Run /break-ui on `ProductCard` and the product page (long title, Hindi title, missing image, `stock: 0`, ₹1,00,00,000 price); fix what breaks.
- [ ] **Step 5:** Preview check at 375px and 1280px: browse → category → product → pincode `682001` → add to cart → cart. No console errors. `npm run build`: first-load JS for `/` and `/p/[slug]` under 150 KB.
- [ ] **Step 6:** Commit `feat: storefront pages and cart`.

### Task 5: Sign in and sign up screens

**Files:**
- Create: `app/signin/page.tsx`, `app/signup/page.tsx`

- [ ] **Step 1:** Build both screens (phone or email + password, labelled fields, inline errors). Submitting shows "Sign-in arrives with the live store. Use the Demo bar to switch roles." No credentials stored or sent.
- [ ] **Step 2:** Preview check: labels read correctly via `read_page`, focus ring visible, submit shows the message.
- [ ] **Step 3:** Commit `feat: sign in and sign up screens (demo)`.

### Task 6: Seller area

**Files:**
- Create: `app/seller/page.tsx` (dashboard or status), `app/seller/apply/page.tsx`, `app/seller/products/page.tsx`, `app/seller/products/new/page.tsx`, `app/seller/products/[id]/page.tsx`, `app/seller/orders/page.tsx`, `app/seller/actions.ts`
- Create: `components/ProductForm.tsx`

**Interfaces:**
- Consumes: `getRole`, `RoleGate` (Task 3); `submitSellerApplication`, `getSeller`, `getSellerCategories`, `getProducts`, `createProduct`, `updateProduct`, `getOrders`, `CommerceError` (Task 2)

- [ ] **Step 1:** Apply page: name, business name, seller category, GSTIN, mobile. Server action maps `CommerceError('invalid')` to field errors; success switches the demo role to the new seller and shows the pending state.
- [ ] **Step 2:** `/seller` shows: pending → "We're checking your details" ; rejected → the admin's reason; approved → links to products and orders.
- [ ] **Step 3:** Products list (own only), new and edit via `ProductForm` (price entered in rupees, stored as paise; GST rate select 0/5/18/40; HSN; stock; image URL + alt text). Edit page for a product the seller doesn't own → `notFound()`.
- [ ] **Step 4:** Orders list (own only), status shown in words.
- [ ] **Step 5:** Preview check as an approved seller (add a product → it appears in the store), as a pending seller (product pages show the pending panel, not the form), and as seller A on seller B's edit URL (404).
- [ ] **Step 6:** Commit `feat: seller application and dashboard`.

### Task 7: Admin area

**Files:**
- Create: `app/admin/page.tsx` (overview: pending count, links), `app/admin/sellers/page.tsx` (tabs: Waiting, Approved, Rejected), `app/admin/sellers/[id]/page.tsx`, `app/admin/categories/page.tsx`, `app/admin/products/page.tsx`, `app/admin/orders/page.tsx`, `app/admin/actions.ts`

**Interfaces:**
- Consumes: `RoleGate` (Task 3); `getSellers`, `getSeller`, `approveSeller`, `rejectSeller`, `getSellerCategories`, `addSellerCategory`, `renameSellerCategory`, `removeSellerCategory`, `getProducts`, `setProductHidden`, `updateProduct`, `getOrders` (Task 2)

Words for a non-technical owner: "Waiting for you", "Approve", "Turn down" (asks for a reason the seller will see), "Hide from store" / "Show in store". No IDs shown in the UI.

- [ ] **Step 1:** Seller queue and detail page with Approve / Turn down (reason required, inline error when blank).
- [ ] **Step 2:** Seller categories: add, rename, remove; removing one in use shows "N sellers use this category" instead of failing silently.
- [ ] **Step 3:** All products (including hidden) with seller name and hide/show toggle; admin can post products as the `owner` seller using `ProductForm`.
- [ ] **Step 4:** All orders, filterable by seller.
- [ ] **Step 5:** Run /break-ui on the sellers and products tables (long names, Hindi, 0 rows, 500 rows); fix what breaks.
- [ ] **Step 6:** Preview check: approve a pending seller → switch to that seller → can add products; hide a product → gone from store, direct URL 404.
- [ ] **Step 7:** Commit `feat: admin area`.

### Task 8: End-to-end smoke test and final checks

**Files:**
- Create: `playwright.config.ts` (webServer `npm run build && npm start`, port 3000, mobile Chrome 375px project), `e2e/smoke.spec.ts`
- Create: `README.md` (what this is, `npm install`, `npm run dev`, `npm test`, `npm run e2e`, demo bar note)

- [ ] **Step 1: Write the smoke test:** shopper opens home → category → product → enters pincode `682001` sees delivery message → adds to cart → cart shows ₹ total and "coming soon" checkout. Switch to a new seller via the apply form → sees pending. Switch to Admin → approves that seller. Switch back to the seller → adds a product → product appears in search.
- [ ] **Step 2:** Run `npm run e2e` → PASS (install browsers first with `npx playwright install chromium`).
- [ ] **Step 3:** Run `npm test`, `npm run lint`, `npm run build`; all pass; JS budget from Task 4 still met.
- [ ] **Step 4:** Commit `test: end-to-end smoke test and README`, then push `main`.
