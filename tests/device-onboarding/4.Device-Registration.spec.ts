import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
  await page.getByPlaceholder(/password/i).fill('Airpro#123');
  const loginBtn = page.getByRole('button', {name: /log in/i});
  await expect(loginBtn).toBeEnabled();
  await Promise.all([page.waitForNavigation({ timeout: 15000 }),loginBtn.click(),]);
  await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard', {timeout: 15000});
});

test('Device Registration - manual valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/ap');

  await page.waitForLoadState('networkidle');
  await page.locator('span:has-text("TestNetwork")').first().click();
  await page.getByRole('button', { name: 'ADD' }).click();
  await page.getByPlaceholder('Serial Number').fill('SN12332112');
  await page.getByPlaceholder('Alias (Optional)').fill('TestDevice01');
  await page.getByRole('button', { name: 'Add 1 Device(S)' }).click();
});