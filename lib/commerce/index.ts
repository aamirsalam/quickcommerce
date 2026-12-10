// Public commerce API. Every screen goes through these functions.
// Phase 1 reads an in-memory demo store; phase 2 swaps the internals for Medusa.
import { GST_RATES } from '@/lib/format';
import { isValidGSTIN, isValidIndianMobile, normalizeMobile } from '@/lib/validate';
import { seed, type DemoState } from './demo-data';
import {
  CommerceError,
  type Category,
  type Order,
  type Product,
  type ProductInput,
  type Seller,
  type SellerApplicationInput,
  type SellerCategory,
  type SellerStatus,
} from './types';

export * from './types';

// shortcut: in-memory demo state, lost on server restart; replaced by Medusa in phase 2
const g = globalThis as unknown as { __koraDemo?: DemoState };
const db = (): DemoState => (g.__koraDemo ??= seed());

export function resetDemoData(): void {
  g.__koraDemo = seed();
}

const clone = <T>(v: T): T => structuredClone(v);
const newId = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`;

function invalid(message: string, field?: string): never {
  throw new CommerceError('invalid', message, field);
}

function required(value: string, field: string, label: string): string {
  const v = value?.trim() ?? '';
  if (!v) invalid(`${label} is required.`, field);
  return v;
}

function findSeller(id: string): Seller {
  const s = db().sellers.find((x) => x.id === id);
  if (!s) throw new CommerceError('not_found', 'Seller not found.');
  return s;
}

function findProductById(id: string): Product {
  const p = db().products.find((x) => x.id === id);
  if (!p) throw new CommerceError('not_found', 'Product not found.');
  return p;
}

// ---------- categories ----------

export async function getCategories(): Promise<Category[]> {
  return clone(db().categories);
}

// ---------- products ----------

export async function getProducts(opts: { categorySlug?: string; query?: string; sellerId?: string; includeHidden?: boolean } = {}): Promise<Product[]> {
  const { categorySlug, query, sellerId, includeHidden } = opts;
  const categoryId = categorySlug ? db().categories.find((c) => c.slug === categorySlug)?.id ?? '__none__' : undefined;
  const q = query?.trim().toLocaleLowerCase();
  return clone(
    db().products.filter(
      (p) =>
        (includeHidden || !p.hidden) &&
        (!categoryId || p.categoryId === categoryId) &&
        (!sellerId || p.sellerId === sellerId) &&
        (!q || p.title.toLocaleLowerCase().includes(q) || p.description.toLocaleLowerCase().includes(q)),
    ),
  );
}

export async function getProduct(slug: string, opts: { includeHidden?: boolean } = {}): Promise<Product | null> {
  const p = db().products.find((x) => x.slug === slug);
  if (!p || (p.hidden && !opts.includeHidden)) return null;
  return clone(p);
}

export async function getProductById(id: string): Promise<Product | null> {
  const p = db().products.find((x) => x.id === id);
  return p ? clone(p) : null;
}

function slugify(title: string): string {
  const base = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return base || 'product';
}

function uniqueSlug(title: string): string {
  const base = slugify(title);
  const taken = new Set(db().products.map((p) => p.slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}

function validateProduct(input: ProductInput): ProductInput {
  const title = required(input.title, 'title', 'Name');
  if (!db().categories.some((c) => c.id === input.categoryId)) invalid('Choose a category.', 'categoryId');
  if (!Number.isInteger(input.pricePaise) || input.pricePaise <= 0) invalid('Enter a price above ₹0.', 'pricePaise');
  if (!GST_RATES.includes(input.gstRate)) invalid('Choose a GST rate.', 'gstRate');
  if (!/^\d{4,8}$/.test(input.hsn?.trim() ?? '')) invalid('HSN code is 4 to 8 digits.', 'hsn');
  if (!Number.isInteger(input.stock) || input.stock < 0) invalid('Stock must be 0 or more.', 'stock');
  return { ...input, title, description: input.description?.trim() ?? '', hsn: input.hsn.trim(), images: input.images ?? [] };
}

export async function createProduct(sellerId: string, input: ProductInput): Promise<Product> {
  const seller = findSeller(sellerId);
  if (seller.status !== 'approved') throw new CommerceError('forbidden', 'Your seller profile must be approved before you can add products.');
  const clean = validateProduct(input);
  const product: Product = { ...clean, id: newId('p'), slug: uniqueSlug(clean.title), sellerId, hidden: false };
  db().products.push(product);
  return clone(product);
}

/** sellerId null means the admin is editing. */
export async function updateProduct(id: string, sellerId: string | null, input: Partial<ProductInput>): Promise<Product> {
  const product = findProductById(id);
  if (sellerId !== null && product.sellerId !== sellerId) throw new CommerceError('forbidden', 'You can only edit your own products.');
  const clean = validateProduct({ ...product, ...input });
  Object.assign(product, clean);
  return clone(product);
}

export async function setProductHidden(id: string, hidden: boolean): Promise<Product> {
  const product = findProductById(id);
  product.hidden = hidden;
  return clone(product);
}

// ---------- sellers ----------

export async function getSeller(id: string): Promise<Seller | null> {
  const s = db().sellers.find((x) => x.id === id);
  return s ? clone(s) : null;
}

export async function getSellers(status?: SellerStatus): Promise<Seller[]> {
  return clone(db().sellers.filter((s) => !status || s.status === status));
}

export async function submitSellerApplication(input: SellerApplicationInput): Promise<Seller> {
  const errors: Record<string, string> = {};
  const name = input.name?.trim() ?? '';
  const businessName = input.businessName?.trim() ?? '';
  if (!name) errors.name = 'Your name is required.';
  if (!businessName) errors.businessName = 'Business name is required.';
  if (!db().sellerCategories.some((c) => c.id === input.sellerCategoryId)) errors.sellerCategoryId = 'Choose what kind of seller you are.';
  if (!isValidGSTIN(input.gstin ?? '')) errors.gstin = 'Enter a valid 15-character GSTIN.';
  if (!isValidIndianMobile(input.phone ?? '')) errors.phone = 'Enter a 10-digit Indian mobile number.';
  if (Object.keys(errors).length) throw new CommerceError('invalid', 'Check the highlighted fields.', undefined, errors);
  const seller: Seller = {
    id: newId('s'),
    name,
    businessName,
    sellerCategoryId: input.sellerCategoryId,
    gstin: input.gstin.trim().toUpperCase(),
    phone: normalizeMobile(input.phone),
    status: 'pending',
    appliedAt: new Date().toISOString(),
  };
  db().sellers.push(seller);
  return clone(seller);
}

export async function approveSeller(id: string): Promise<Seller> {
  const s = findSeller(id);
  s.status = 'approved';
  delete s.rejectionReason;
  return clone(s);
}

export async function rejectSeller(id: string, reason: string): Promise<Seller> {
  const s = findSeller(id);
  s.rejectionReason = required(reason, 'reason', 'A reason');
  s.status = 'rejected';
  return clone(s);
}

// ---------- seller categories ----------

export async function getSellerCategories(): Promise<SellerCategory[]> {
  return clone(db().sellerCategories);
}

function assertUniqueName(name: string, exceptId?: string) {
  const lower = name.toLocaleLowerCase();
  if (db().sellerCategories.some((c) => c.id !== exceptId && c.name.toLocaleLowerCase() === lower)) {
    throw new CommerceError('conflict', `"${name}" already exists.`, 'name');
  }
}

export async function addSellerCategory(name: string): Promise<SellerCategory> {
  const clean = required(name, 'name', 'Name');
  assertUniqueName(clean);
  const cat = { id: newId('sc'), name: clean };
  db().sellerCategories.push(cat);
  return clone(cat);
}

export async function renameSellerCategory(id: string, name: string): Promise<SellerCategory> {
  const cat = db().sellerCategories.find((c) => c.id === id);
  if (!cat) throw new CommerceError('not_found', 'Category not found.');
  const clean = required(name, 'name', 'Name');
  assertUniqueName(clean, id);
  cat.name = clean;
  return clone(cat);
}

export async function removeSellerCategory(id: string): Promise<void> {
  const inUse = db().sellers.filter((s) => s.sellerCategoryId === id).length;
  if (inUse > 0) throw new CommerceError('conflict', `${inUse} ${inUse === 1 ? 'seller uses' : 'sellers use'} this category.`);
  db().sellerCategories = db().sellerCategories.filter((c) => c.id !== id);
}

// ---------- orders ----------

export async function getOrders(opts: { sellerId?: string } = {}): Promise<Order[]> {
  return clone(
    db()
      .orders.filter((o) => !opts.sellerId || o.sellerId === opts.sellerId)
      .sort((a, b) => b.placedAt.localeCompare(a.placedAt)),
  );
}

/** id → business name, for showing who sells what. */
export async function getSellerNames(): Promise<Record<string, string>> {
  return Object.fromEntries(db().sellers.map((s) => [s.id, s.businessName]));
}
