import { expect, test, type Page } from '@playwright/test';

async function viewAs(page: Page, label: string) {
  const select = page.locator('#demo-role');
  const value = await select.locator('option', { hasText: label }).getAttribute('value');
  await select.selectOption(value!);
  await expect(select).toHaveValue(value!);
  await page.waitForLoadState('networkidle');
}

test('shopper browses, checks delivery and keeps a bag across reloads', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Shop by category' }).getByRole('link', { name: 'Kitchen' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Kitchen' })).toBeVisible();
  await page.getByRole('link', { name: 'Speckled' }).or(page.getByRole('link', { name: /Serving bowl/ })).first().click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Serving bowl');

  await page.getByLabel('Check delivery').fill('68 2001');
  await page.getByRole('button', { name: 'Check' }).click();
  await expect(page.getByText('Delivers to 682001 in 3 to 5 days.')).toBeVisible();
  await page.getByLabel('Check delivery').fill('6820');
  await page.getByRole('button', { name: 'Check' }).click();
  await expect(page.getByText('Enter a 6-digit pincode.')).toBeVisible();

  await page.getByRole('button', { name: 'Add to bag' }).click();
  await expect(page.getByRole('link', { name: 'Bag, 1 item' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('link', { name: 'Bag, 1 item' })).toBeVisible();

  await page.goto('/cart');
  await expect(page.getByText('₹899').first()).toBeVisible();
  await expect(page.getByText('Checkout opens when the store goes live.', { exact: false })).toBeVisible();
});

test('a new seller applies, the owner approves, and their product goes live', async ({ page }) => {
  await page.goto('/seller/apply');
  await page.getByLabel('Your name').fill('Test Seller');
  await page.getByLabel('Business name').fill('E2E Weaves');
  await page.getByLabel('What kind of seller are you?').selectOption({ label: 'Maker' });
  await page.getByLabel('GSTIN').fill('32ABCDE1234F1Z5');
  await page.getByLabel('Mobile number').fill('98470 12345');
  await page.getByRole('button', { name: 'Send application' }).click();
  await expect(page.getByText("We're checking your details for E2E Weaves.", { exact: false })).toBeVisible();

  await page.goto('/seller/products/new');
  await expect(page.getByText('once your seller profile is approved', { exact: false })).toBeVisible();

  await viewAs(page, 'Admin (store owner)');
  await page.goto('/admin/sellers');
  await page.getByRole('link', { name: /E2E Weaves/ }).click();
  await page.getByRole('button', { name: 'Approve E2E Weaves' }).click();
  await expect(page.getByText('Approved. E2E Weaves can add products now.')).toBeVisible();

  await viewAs(page, 'Seller: E2E Weaves');
  await page.goto('/seller/products/new');
  await page.getByLabel('Product name').fill('Handwoven table runner');
  await page.getByLabel('Category', { exact: true }).selectOption({ label: 'Home' });
  await page.getByLabel('Price in rupees, including GST').fill('799');
  await page.getByLabel('HSN code').fill('6304');
  await page.getByLabel('How many do you have?').fill('6');
  await page.getByRole('button', { name: 'Add product' }).click();
  await expect(page.getByText('Product saved.')).toBeVisible();

  await page.goto('/search?q=table+runner');
  await expect(page.getByRole('link', { name: 'Handwoven table runner' })).toBeVisible();
});
