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

  test('Configure Client Blacklist/Whitelist flow', async ({ page }) => {
    // Step 1: Go to Clients → Client W&B List
    await page.goto('https://new.cloud.netstream.net.in/pages/wblist');
    // Step 2: Select Whitelist or Blacklist
    await page.getByRole('tab', { name: 'Whitelist' }).click();
    // Step 3: Click Add to configure settings
    await page.getByRole('button', { name: 'Add Client' }).click();
    // Step 4: Choose scope (Network / Device / SSID)
    const popup = page.locator('.client-config-popup');
    await expect(popup).toBeVisible();
    await popup.getByLabel('Scope').selectOption('Network');
    // Step 5: Enter MAC Address
    await popup.getByLabel('MAC Address').fill('AA:BB:CC:DD:EE:FF');
    // Step 6: Click Add Total to finalize
    await popup.getByRole('button', { name: 'Add Total' }).click();
    // Assertion: Verify client is added to whitelist
    await expect(page.getByText('AA:BB:CC:DD:EE:FF')).toBeVisible();
  });

});