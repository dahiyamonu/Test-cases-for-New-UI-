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
test.describe('Wireless Client Management', () => {
  test('View Client List flow', async ({ page }) => {
    // Step 1: Go to Clients → Client List
    await page.goto('https://new.cloud.netstream.net.in/pages/client');
    // Step 2: Select the network
    await page.getByRole('combobox', { name: 'Networks' }).selectOption('MyNetwork');
    // Step 3: Choose Online or History
    await page.getByRole('tab', { name: 'Online' }).click();
    // Assertion: Verify online clients are visible
    const onlineList = page.locator('.client-list-online');
    await expect(onlineList).toBeVisible();
    // Switch to History
    await page.getByRole('tab', { name: 'History' }).click();
    // Assertion: Verify history clients are visible
    const historyList = page.locator('.client-list-history');
    await expect(historyList).toBeVisible();
  });

});