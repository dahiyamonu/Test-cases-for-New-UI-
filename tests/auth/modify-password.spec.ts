import { test, expect } from '@playwright/test';

test.describe('Change Password Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://new.cloud.netstream.net.in/auth/login');
        await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
        await page.getByPlaceholder(/password/i).fill('airpro#123');
        const loginBtn = page.getByRole('button', { name: /log in/i });
        await expect(loginBtn).toBeEnabled();
        await loginBtn.click();
    // Dashboard redirect
        await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard',{ timeout: 5000 });
    // Redirect to Change Password
        await page.goto('https://new.cloud.netstream.net.in/pages/user-account/change-password');
        await expect(page).toHaveURL(/change-password/);
    });
  test('Show error when new password and confirm password do not match', async ({ page }) => {
    await page.getByLabel(/Current Password/i).fill('airpro#123');
    await page.getByLabel(/New Password/i).fill('Airpro@123');
    await page.getByLabel(/Confirm Password/i).fill('WrongPassword@123');
    const submitBtn = page.getByRole('button', { name: /Reset/i });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();
    await expect(page.getByText(/passwords do not match/i)).toBeVisible();
  });

  test('Show error for incorrect current password', async ({ page }) => {
    await page.getByLabel(/Current Password/i).fill('Demo@1234');
    await page.getByLabel(/New Password/i).fill('Airpro@123');
    await page.getByLabel(/Confirm Password/i).fill('Airpro@123');
    await page.getByRole('button', { name: /Reset/i }).click();
    await expect(page.getByText(/current password is incorrect/i)).toBeVisible();
  });

  test('Successfully change password with valid inputs', async ({ page }) => {
    await page.getByLabel(/Current Password/i).fill('airpro#123');
    await page.getByLabel(/New Password/i).fill('Airpro@123');
    await page.getByLabel(/Confirm Password/i).fill('Airpro@123');
    const submitBtn = page.getByRole('button', { name: /Reset/i });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();
    await expect(page.getByText(/password changed successfully/i)).toBeVisible();
  });
});