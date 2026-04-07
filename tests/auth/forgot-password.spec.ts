import { test, expect } from '@playwright/test';

test.describe('Forgot Password', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/auth/login',{ waitUntil: 'domcontentloaded' });
    const forgotLink = page.getByRole('link', {name: /forgot password/i});
    await expect(forgotLink).toBeVisible({ timeout: 10000 });
    await forgotLink.click();
    await page.waitForURL(/request-password/, { timeout: 15000 });
  });
  test('Submit valid email and show success message', async ({ page }) => {
    await page.getByLabel(/email/i).fill('mdahiya9728+1@gmail.com');
    await page.getByRole('button', {name: /request password/i}).click();
    const message = page.locator('[role="alert"], .toast, .alert, .success, nb-alert');
    await expect(message).toBeVisible({ timeout: 15000 });
  });
});