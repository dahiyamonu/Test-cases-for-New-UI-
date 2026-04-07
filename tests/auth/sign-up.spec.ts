import { test, expect } from '@playwright/test';

function uniqueEmail() {
  return `user_${Date.now()}@gmail.com`;
}

test.describe('Signup Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/auth/register');
    await page.waitForSelector('text=Register');
  });
  // ✅ Existing email
  test('should show error for existing email', async ({ page }) => {
    await page.getByLabel('First Name').fill('Mandeep');
    await page.getByLabel('Last Name').fill('Dahiya');
    await page.getByLabel('Email Address').fill('mdahiya9728+1@gmail.com');
    await page.locator('#password1').fill('Airpro#123');
    await page.locator('#password2').fill('Airpro#123');
    // country dropdown
    await page.locator('nb-select[formcontrolname="country"]').click();
    await page.locator('input[placeholder="Search..."]').fill('India');
    await page.locator('nb-option:has-text("India")').click();
    await page.getByLabel('Phone Number').fill('9728096729');
    await page.getByRole('button', { name: /register/i }).click();
    await expect(page.locator('.error-message'))
      .toContainText('Email already exists');
  });
  // ✅ password mismatch
  test('should validate password mismatch', async ({ page }) => {
    await page.getByLabel('First Name').fill('Mandeep');
    await page.getByLabel('Last Name').fill('Dahiya');
    await page.getByLabel('Email Address').fill(uniqueEmail());
    await page.locator('#password1').fill('Airpro#123');
    await page.locator('#password2').fill('Airpro#456');
    await page.getByLabel('Country').click();
    await page.getByPlaceholder('Search...').fill('India');
    await page.getByText('India', { exact: true }).click();
    await page.getByLabel('Phone Number').fill('9728096729');
    await page.getByRole('button', { name: /register/i }).click();
    await expect(page.locator('.error-message'))
      .toContainText('Passwords do not match');
  });
  // ✅ invalid email
  test('should validate email format', async ({ page }) => {
    await page.getByLabel('First Name').fill('Mandeep');
    await page.getByLabel('Last Name').fill('Dahiya');
    await page.getByLabel('Email Address').fill('mandeep123');
    await page.locator('#password1').fill('Airpro#123');
    await page.locator('#password2').fill('Airpro#123');
    await page.getByLabel('Country').click();
    await page.getByPlaceholder('Search...').fill('India');
    await page.getByText('India', { exact: true }).click();
    await page.getByLabel('Phone Number').fill('9728096729');
    await page.getByRole('button', { name: /register/i }).click();
    await expect(page.locator('.error-message'))
      .toContainText('Invalid email');
  });
  // ✅ successful signup
  test('should sign up successfully', async ({ page }) => {
    const email = uniqueEmail();
    await page.getByLabel('First Name').fill('Mandeep');
    await page.getByLabel('Last Name').fill('Dahiya');
    await page.getByLabel('Email Address').fill(email);
    await page.locator('#password1').fill('Airpro#123');
    await page.locator('#password2').fill('Airpro#123');
    await page.getByLabel('Country').click();
    await page.getByPlaceholder('Search...').fill('India');
    await page.getByText('India', { exact: true }).click();
    await page.getByLabel('Phone Number').fill('9728096729');
    await page.getByRole('button', { name: /register/i }).click();
    await expect(page.locator('.nb-toast')).toContainText('Signup successful');
    await expect(page).toHaveURL(/login/);
  });
});