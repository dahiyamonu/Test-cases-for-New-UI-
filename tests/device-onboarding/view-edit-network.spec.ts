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
test('View Network - valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/networks');
  await page.click('text=Actions');
  await page.click('css=[data-testid="view-network"]');
  await expect(page.locator('.network-details')).toBeVisible();
  await page.click('css=[data-testid="close-details"]');
  await expect(page.locator('.network-details')).toBeHidden();
});
test('Edit Network - valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/networks');
  await page.click('text=Actions');
  await page.click('css=[data-testid="edit-network"]');
  await page.fill('textarea[name="description"]', 'Updated description');
  await page.click('text=Update');
  await expect(page.locator('.success-message')).toHaveText('Network updated successfully');
  await expect(page.locator('.network-list')).toContainText('Updated description');
});