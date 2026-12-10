import { expect, test } from 'vitest';
import { readProductForm } from '@/lib/product-form';

const base = { title: 'Mug', description: '', categoryId: 'cat-kitchen', price: '449', gstRate: '5', hsn: '6912', stock: '10', picture: 'mug', alt: '' };

test('readProductForm builds input in paise with a picture', () => {
  const { input } = readProductForm(base);
  expect(input?.pricePaise).toBe(44900);
  expect(input?.stock).toBe(10);
  expect(input?.images).toEqual([{ src: '/img/p/mug.svg', alt: 'Mug' }]);
});

test('readProductForm flags bad numbers and unknown pictures', () => {
  const { fieldErrors } = readProductForm({ ...base, price: 'free', stock: '2.5', gstRate: '12' });
  expect(Object.keys(fieldErrors ?? {}).sort()).toEqual(['gstRate', 'price', 'stock']);
  expect(readProductForm({ ...base, picture: '../evil' }).input?.images).toEqual([]);
});
