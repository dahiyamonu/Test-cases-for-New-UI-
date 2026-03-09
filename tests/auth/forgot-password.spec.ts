import { test, expect } from '@playwright/test';

test.describe('Forgot Password', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/auth/login');
    await page.getByRole('link', { name: /forgot password/i }).click();
    await expect(page).toHaveURL(/request-password/);
  });
  test('Forgot Password page should load', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /forgot password/i })).toBeVisible();
  });
    test('Submit valid email and show success message', async ({ page }) => {
    await page.getByLabel(/email/i).fill('mdahiya9728+1@gmail.com');
    await page.getByRole('button', { name: /request password/i }).click();
    await expect(page.getByText(/check your email/i)).toBeVisible();
  });
});
