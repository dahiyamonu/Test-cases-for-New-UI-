import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/auth/login');
  await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
  await page.getByPlaceholder(/password/i).fill('Airpro#123');
  const loginBtn = page.getByRole('button', { name: /log in/i });
  await expect(loginBtn).toBeEnabled();
  await Promise.all([page.waitForNavigation({ timeout: 15000 }),loginBtn.click(),]);
  await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard', { timeout: 15000 });
});
test.describe('Update User Details', () => {
  test('should update user name successfully', async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/pages/user-account/profile');
    // First Name
    const firstName = page.getByLabel(/first name/i);
    await firstName.fill('Mandeep Singh');
    // Last Name (optional but safer)
    const lastName = page.getByLabel(/last name/i);
    await lastName.fill('Dahiya');
    // Country dropdown (optional)
    // await page.getByLabel(/country/i).selectOption({ label: 'India' });
    const submitBtn = page.getByRole('button', { name: /submit/i });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();
  });
});