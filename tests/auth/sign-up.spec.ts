import { test, expect } from '@playwright/test';

function uniqueEmail() {
  return `user_${Date.now()}@example.com`;
}

test.describe('Signup Page', () => {

  test('should sign up successfully with valid details', async ({ page }) => {
    await page.goto('/signup');

    const email = uniqueEmail();
    await page.fill('input[name="fullName"]', 'Mandeep Singh');
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', 'Password123!');
    await page.fill('input[name="confirmPassword"]', 'Password123!');
    await page.click('button[type="submit"]');

    await expect(page.locator('.nb-toast')).toContainText('Signup successful');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should show error for existing email', async ({ page }) => {
    await page.goto('/signup');

    await page.fill('input[name="fullName"]', 'Test User');
    await page.fill('input[name="email"]', 'alreadyused@example.com');
    await page.fill('input[name="password"]', 'Password123!');
    await page.fill('input[name="confirmPassword"]', 'Password123!');
    await page.click('button[type="submit"]');

    await expect(page.locator('.error-message')).toContainText('Email already exists');
  });

  test('should validate password mismatch', async ({ page }) => {
    await page.goto('/signup');

    await page.fill('input[name="fullName"]', 'Mismatch User');
    await page.fill('input[name="email"]', uniqueEmail());
    await page.fill('input[name="password"]', 'Password123!');
    await page.fill('input[name="confirmPassword"]', 'Password456!');
    await page.click('button[type="submit"]');

    await expect(page.locator('.error-message')).toContainText('Passwords do not match');
  });

  test('should validate email format', async ({ page }) => {
    await page.goto('/signup');

    await page.fill('input[name="fullName"]', 'Invalid Email User');
    await page.fill('input[name="email"]', 'invalid-email');
    await page.fill('input[name="password"]', 'Password123!');
    await page.fill('input[name="confirmPassword"]', 'Password123!');
    await page.click('button[type="submit"]');

    await expect(page.locator('.error-message')).toContainText('Invalid email');
  });

});