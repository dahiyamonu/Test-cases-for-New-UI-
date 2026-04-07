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

test('Cloud RF Scan - valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/ap');
  await page.click('text=RF Scan');
  await page.click('text=(((|)))');
  await page.click('text=Allow');
  await expect(page.locator('.rfscan-results')).toBeVisible();
  await expect(page.locator('.rfscan-results')).toContainText('Signal Strength');
});