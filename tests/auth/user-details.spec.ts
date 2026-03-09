import { test, expect } from '@playwright/test';

test.describe('Update User Details', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/auth/login');
    await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
    await page.getByPlaceholder(/password/i).fill('airpro#123');
    const loginBtn = page.getByRole('button', { name: /log in/i });
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
    await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard',{ timeout: 5000 });
    await page.goto('https://new.cloud.netstream.net.in/pages/user-account/profile');
  });
  test('should update user name successfully', async ({ page }) => {
    await page.fill('input[name="First Name"]', 'Mandeep Singh');
    await page.click('button[type="Submit"]');
    await expect(page.locator('.nb-toast')).toContainText('Profile updated');
    await page.reload();
    await expect(page.locator('input[name="First Name"]')).toHaveValue('Mandeep Singh');
  });
  // test('should update email and validate format', async ({ page }) => {
  //   await page.goto('/profile');
  //   // Invalid email
  //   await page.fill('input[name="email"]', 'invalid-email');
  //   await page.click('button[type="submit"]');
  //   await expect(page.locator('.error-message')).toContainText('Invalid email');
  //   // Valid email
  //   await page.fill('input[name="email"]', 'mandeep@example.com');
  //   await page.click('button[type="submit"]');
  //   await expect(page.locator('.nb-toast')).toContainText('Profile updated');
  //   await page.reload();
  //   await expect(page.locator('input[name="email"]')).toHaveValue('mandeep@example.com');
  // });
  // test('should update password with confirmation', async ({ page }) => {
  //   await page.goto('/profile');
  //   await page.fill('input[name="password"]', 'newPassword123');
  //   await page.fill('input[name="confirmPassword"]', 'newPassword123');
  //   await page.click('button[type="submit"]');

  //   await expect(page.locator('.nb-toast')).toContainText('Password updated');
  // });
});