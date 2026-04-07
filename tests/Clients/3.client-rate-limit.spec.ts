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

  test('Configure Client Rate Limit flow', async ({ page }) => {
    // Step 1: Go to Clients → Client Rate Limit
    await page.goto('https://new.cloud.netstream.net.in/pages/clientrate');
    // Step 2: Click Add
    await page.getByRole('button', { name: 'Add' }).click();
    // Step 3: In the pop-up, configure rate limit settings
    const popup = page.locator('.rate-limit-popup');
    await expect(popup).toBeVisible();
    // Step 4: Set Uplink and Downlink limits
    await popup.getByLabel('Uplink Limit (Mbps)').fill('10');
    await popup.getByLabel('Downlink Limit (Mbps)').fill('50');
    // Step 5: Apply Rate Limit
    await popup.getByRole('button', { name: 'Apply Rate Limit' }).click();
    // Assertion: Verify rate limit applied successfully
    await expect(page.getByText('Rate limit applied successfully')).toBeVisible();
  });

});
