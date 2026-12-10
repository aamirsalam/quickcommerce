import { expect, test } from 'vitest';
import { cartCount, cartReducer, type CartLine } from '@/lib/cart';

test('adding twice gives qty 2', () => {
  let lines: CartLine[] = [];
  lines = cartReducer(lines, { type: 'add', productId: 'p1', stock: 5 });
  lines = cartReducer(lines, { type: 'add', productId: 'p1', stock: 5 });
  expect(lines).toEqual([{ productId: 'p1', qty: 2 }]);
});

test('qty never exceeds stock', () => {
  let lines: CartLine[] = [{ productId: 'p1', qty: 2 }];
  lines = cartReducer(lines, { type: 'add', productId: 'p1', stock: 2 });
  expect(lines[0].qty).toBe(2);
  lines = cartReducer(lines, { type: 'setQty', productId: 'p1', qty: 9, stock: 3 });
  expect(lines[0].qty).toBe(3);
});

test('setQty to 0 removes the line', () => {
  const lines = cartReducer([{ productId: 'p1', qty: 2 }], { type: 'setQty', productId: 'p1', qty: 0, stock: 5 });
  expect(lines).toEqual([]);
});

test('adding an out-of-stock product changes nothing', () => {
  expect(cartReducer([], { type: 'add', productId: 'p1', stock: 0 })).toEqual([]);
});

test('remove and count', () => {
  const lines = [{ productId: 'p1', qty: 2 }, { productId: 'p2', qty: 1 }];
  expect(cartCount(lines)).toBe(3);
  expect(cartReducer(lines, { type: 'remove', productId: 'p1' })).toEqual([{ productId: 'p2', qty: 1 }]);
});

test('parseStoredCart drops malformed data', async () => {
  const { parseStoredCart } = await import('@/lib/cart');
  expect(parseStoredCart('not json')).toEqual([]);
  expect(parseStoredCart('{"a":1}')).toEqual([]);
  expect(parseStoredCart('[{"productId":"p1","qty":2},{"productId":3,"qty":1},{"productId":"p2","qty":-1}]')).toEqual([{ productId: 'p1', qty: 2 }]);
  expect(parseStoredCart(null)).toEqual([]);
});
