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


test.describe('Wireless SSID Management', () => {
  test('Delete SSID flow', async ({ page }) => {
    // Step 1: Go to Wireless → Actions
    await page.goto('https://new.cloud.netstream.net.in/pages/wireless/basic');
    // Step 2: Click the Delete icon
    await page.getByRole('button', { name: 'Delete SSID' }).click();
    // Step 3: Confirm deletion
    const confirmDialog = page.locator('.confirm-delete');
    await expect(confirmDialog).toBeVisible();
    await confirmDialog.getByRole('button', { name: 'Confirm' }).click();
    // Assertion: Verify SSID is removed from the list
    await expect(page.getByText('TestSSID')).toHaveCount(0);
  });

});