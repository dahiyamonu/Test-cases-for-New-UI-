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

test('Move Device - valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/ap');
  await expect(page.getByText('Access Point List')).toBeVisible();
  await page.getByRole('button', { name: /MOVE/i }).click();
  await page.getByRole('button', { name: /SOURCE NETWORK/i }).click();
  const sourceOption = page.locator('.cdk-overlay-container nb-option').filter({ hasText: 'TestNetwork01' }).first();
  await expect(sourceOption).toBeVisible();
  await sourceOption.click();
  await page.locator('nb-dialog-container input[type="checkbox"]').first().click();
  await page.getByRole('button', { name: /TARGET NETWORK/i }).click();
  const targetOption = page.locator('.cdk-overlay-container nb-option').filter({ hasText: 'Test network2' }).first();
  await expect(targetOption).toBeVisible();
  await targetOption.click();
  await page.locator('button:has-text("→")').click();
  await expect(page.getByText(/device moved successfully/i)).toBeVisible();
});