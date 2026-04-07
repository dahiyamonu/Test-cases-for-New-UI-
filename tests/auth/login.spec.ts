import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/auth/login',{ waitUntil: 'domcontentloaded' });
  });
  test('Login page should load', async ({ page }) => {
    await expect(page.getByRole('button', { name: /log in/i })).toBeVisible({ timeout: 10000 });
  });
  test('Should show error for wrong credentials', async ({ page }) => {
    await page.getByPlaceholder(/email/i).fill('wronguser@test.com');
    await page.getByPlaceholder(/password/i).fill('WrongPass@123');
    const loginBtn = page.getByRole('button', {name: /log in/i});
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
    await expect(page.locator('[role="alert"], .toast, .error, nb-alert')).toBeVisible({ timeout: 10000 });
  });
  test('Should show error for invalid password', async ({ page }) => {
    await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
    await page.getByPlaceholder(/password/i).fill('Wrong@123');
    const loginBtn = page.getByRole('button', {name: /log in/i});
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
    await expect(page.locator('[role="alert"], .toast, .error, nb-alert')).toBeVisible({ timeout: 10000 });
  });
  test('Login with valid credentials', async ({ page }) => {
    await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
    await page.getByPlaceholder(/password/i).fill('Airpro#123');
    const loginBtn = page.getByRole('button', {name: /log in/i});
    await expect(loginBtn).toBeEnabled();
    await Promise.all([page.waitForNavigation({ timeout: 15000 }),loginBtn.click(),]);
    await expect(page).toHaveURL(/dashboard/,{ timeout: 15000 });
  });
});