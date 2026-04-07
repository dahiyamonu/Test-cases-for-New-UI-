import { test, expect } from '@playwright/test';
test.beforeEach(async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
  await page.getByPlaceholder(/password/i).fill('Airpro#123');
  const loginBtn = page.getByRole('button', {name: /log in/i});
  await expect(loginBtn).toBeEnabled();
  await Promise.all([page.waitForNavigation({ timeout: 15000 }),loginBtn.click(),]);
  await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard', {timeout: 15000});
    // Redirect to Change Password
        await page.goto('https://new.cloud.netstream.net.in/pages/user-account/change-password');
        await expect(page).toHaveURL(/change-password/);
});
test.describe('Change Password Page', () => {
  test('Show error when new password and confirm password do not match', async ({ page }) => {
    await page.getByPlaceholder(/Current Password/i).fill('Airpro@123');
    await page.getByPlaceholder(/New Password/i).fill('Airpro@123');
    await page.getByPlaceholder(/Confirm Password/i).fill('WrongPassword@123');
    const submitBtn = page.getByRole('button', { name: /Save/i });
    await expect(submitBtn).toBeDisabled();
    const bodyText = await page.locator('body').innerText();
      console.log(bodyText);
  });

  test('Show error for incorrect current password', async ({ page }) => {
    await page.getByPlaceholder(/Current Password/i).fill('Demo@1234');
    await page.getByPlaceholder(/New Password/i).fill('Airpro@123');
    await page.getByPlaceholder(/Confirm Password/i).fill('Airpro@123');
    await page.getByRole('button', { name: /Save/i }).click();
    const bodyText = await page.locator('body').innerText();
      console.log(bodyText);
  });

  test('Successfully change password with valid inputs', async ({ page }) => {
    await page.getByPlaceholder(/Current Password/i).fill('Airpro@123');
    await page.getByPlaceholder(/New Password/i).fill('Airpro#123');
    await page.getByPlaceholder(/Confirm Password/i).fill('Airpro#123');
    const submitBtn = page.getByRole('button', { name: /Save/i });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();
    const bodyText = await page.locator('body').innerText();
      console.log(bodyText);
  });
});