import { beforeEach, describe, expect, test } from 'vitest';
import {
  CommerceError,
  addSellerCategory,
  approveSeller,
  createProduct,
  getOrders,
  getProduct,
  getProducts,
  getSellerCategories,
  getSellers,
  rejectSeller,
  removeSellerCategory,
  resetDemoData,
  setProductHidden,
  submitSellerApplication,
  updateProduct,
  type ProductInput,
} from '@/lib/commerce';

async function code(p: Promise<unknown>): Promise<string> {
  try {
    await p;
    return 'ok';
  } catch (e) {
    if (e instanceof CommerceError) return e.code;
    throw e;
  }
}

const validApplication = {
  name: 'Asha Menon',
  businessName: 'Asha Weaves',
  sellerCategoryId: '',
  gstin: '32ABCDE1234F1Z5',
  phone: '+91 98470 12345',
};

const productInput: ProductInput = {
  title: 'Cotton tea towel',
  description: 'Soft and absorbent.',
  categoryId: 'cat-kitchen',
  pricePaise: 34900,
  gstRate: 5,
  hsn: '6302',
  images: [{ src: '/img/p/placeholder.svg', alt: 'A folded tea towel' }],
  stock: 10,
};

async function approvedSellerId() {
  return (await getSellers('approved')).find((s) => s.id !== 'owner')!.id;
}

beforeEach(async () => {
  resetDemoData();
  validApplication.sellerCategoryId = (await getSellerCategories())[0].id;
});

describe('products', () => {
  test('getProducts excludes hidden by default', async () => {
    const visible = await getProducts();
    const all = await getProducts({ includeHidden: true });
    expect(visible.every((p) => !p.hidden)).toBe(true);
    expect(all.some((p) => p.hidden)).toBe(true);
    expect(all.length).toBeGreaterThan(visible.length);
  });

  test('getProducts filters by category and query', async () => {
    const kitchen = await getProducts({ categorySlug: 'kitchen' });
    expect(kitchen.length).toBeGreaterThan(0);
    expect(kitchen.every((p) => p.categoryId === 'cat-kitchen')).toBe(true);
    const sample = kitchen[0].title.split(' ')[0];
    const found = await getProducts({ query: sample.toUpperCase() });
    expect(found.some((p) => p.id === kitchen[0].id)).toBe(true);
  });

  test('getProduct hides hidden products from shoppers', async () => {
    const hidden = (await getProducts({ includeHidden: true })).find((p) => p.hidden)!;
    expect(await getProduct(hidden.slug)).toBeNull();
    expect((await getProduct(hidden.slug, { includeHidden: true }))?.id).toBe(hidden.id);
  });

  test('products from sellers who lose approval leave the store', async () => {
    const sellerId = await approvedSellerId();
    const mine = (await getProducts({ sellerId }))[0];
    await rejectSeller(sellerId, 'Documents expired');
    expect((await getProducts()).some((p) => p.sellerId === sellerId)).toBe(false);
    expect(await getProduct(mine.slug)).toBeNull();
    expect((await getProducts({ includeHidden: true })).some((p) => p.id === mine.id)).toBe(true);
  });

  test('setProductHidden toggles visibility', async () => {
    const p = (await getProducts())[0];
    await setProductHidden(p.id, true);
    expect(await getProduct(p.slug)).toBeNull();
  });
});

describe('seller applications', () => {
  test('submitSellerApplication validates input', async () => {
    expect(await code(submitSellerApplication({ ...validApplication, gstin: 'nope' }))).toBe('invalid');
    expect(await code(submitSellerApplication({ ...validApplication, phone: '12345' }))).toBe('invalid');
    expect(await code(submitSellerApplication({ ...validApplication, sellerCategoryId: 'missing' }))).toBe('invalid');
    expect(await code(submitSellerApplication({ ...validApplication, name: '  ' }))).toBe('invalid');
  });

  test('submitSellerApplication reports every bad field at once', async () => {
    try {
      await submitSellerApplication({ name: '', businessName: '', sellerCategoryId: 'x', gstin: 'x', phone: 'x' });
      throw new Error('should have failed');
    } catch (e) {
      expect(e).toBeInstanceOf(CommerceError);
      expect(Object.keys((e as CommerceError).fieldErrors ?? {}).sort()).toEqual(['businessName', 'gstin', 'name', 'phone', 'sellerCategoryId']);
    }
  });

  test('new application is pending', async () => {
    const s = await submitSellerApplication(validApplication);
    expect(s.status).toBe('pending');
    expect(s.gstin).toBe('32ABCDE1234F1Z5');
    expect((await getSellers('pending')).some((x) => x.id === s.id)).toBe(true);
  });

  test('approveSeller approves a pending seller', async () => {
    const s = await submitSellerApplication(validApplication);
    expect((await approveSeller(s.id)).status).toBe('approved');
  });

  test('rejectSeller requires a reason', async () => {
    const s = await submitSellerApplication(validApplication);
    expect(await code(rejectSeller(s.id, ''))).toBe('invalid');
    expect(await code(rejectSeller(s.id, '   '))).toBe('invalid');
    const r = await rejectSeller(s.id, '  GSTIN does not match business name ');
    expect(r.status).toBe('rejected');
    expect(r.rejectionReason).toBe('GSTIN does not match business name');
  });
});

describe('seller products', () => {
  test('createProduct refuses unapproved seller', async () => {
    const pending = (await getSellers('pending'))[0];
    const rejected = (await getSellers('rejected'))[0];
    expect(await code(createProduct(pending.id, productInput))).toBe('forbidden');
    expect(await code(createProduct(rejected.id, productInput))).toBe('forbidden');
  });

  test('createProduct validates input', async () => {
    const id = await approvedSellerId();
    expect(await code(createProduct(id, { ...productInput, pricePaise: 0 }))).toBe('invalid');
    expect(await code(createProduct(id, { ...productInput, pricePaise: 10.5 }))).toBe('invalid');
    expect(await code(createProduct(id, { ...productInput, stock: -1 }))).toBe('invalid');
    expect(await code(createProduct(id, { ...productInput, title: ' ' }))).toBe('invalid');
    expect(await code(createProduct(id, { ...productInput, categoryId: 'nope' }))).toBe('invalid');
  });

  test('createProduct makes unique slugs and goes live', async () => {
    const id = await approvedSellerId();
    const a = await createProduct(id, productInput);
    const b = await createProduct(id, productInput);
    expect(a.slug).toBe('cotton-tea-towel');
    expect(b.slug).toBe('cotton-tea-towel-2');
    expect((await getProduct(a.slug))?.sellerId).toBe(id);
  });

  test('updateProduct refuses non-owner', async () => {
    const id = await approvedSellerId();
    const mine = await createProduct(id, productInput);
    const other = (await getSellers('approved')).find((s) => s.id !== id)!.id;
    expect(await code(updateProduct(mine.id, other, { title: 'Stolen' }))).toBe('forbidden');
    expect((await updateProduct(mine.id, null, { title: 'Edited by admin' })).title).toBe('Edited by admin');
    expect((await updateProduct(mine.id, id, { stock: 3 })).stock).toBe(3);
  });

  test('getOrders filters by seller', async () => {
    const all = await getOrders();
    const sellerId = all[0].sellerId;
    const mine = await getOrders({ sellerId });
    expect(mine.length).toBeGreaterThan(0);
    expect(mine.length).toBeLessThan(all.length);
    expect(mine.every((o) => o.sellerId === sellerId)).toBe(true);
  });
});

describe('seller categories', () => {
  test('removeSellerCategory refuses category in use', async () => {
    const used = (await getSellers())[0].sellerCategoryId;
    expect(await code(removeSellerCategory(used))).toBe('conflict');
    const fresh = await addSellerCategory('Wholesaler');
    await removeSellerCategory(fresh.id);
    expect((await getSellerCategories()).some((c) => c.id === fresh.id)).toBe(false);
  });

  test('addSellerCategory rejects blank and duplicate names', async () => {
    const existing = (await getSellerCategories())[0].name;
    expect(await code(addSellerCategory('  '))).toBe('invalid');
    expect(await code(addSellerCategory(existing.toUpperCase()))).toBe('conflict');
  });
});
