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

  test('Add SSID in Forward Mode - Bridge flow', async ({ page }) => {
    // Step 1: Go to Wireless → Basic and click Add
    await page.goto('/wireless/basic');
    await page.getByRole('button', { name: 'Add' }).click();

    // Step 2: Select the network and click Next
    await page.getByRole('combobox', { name: 'Network Selector' }).selectOption('MyNetwork');
    await page.getByRole('button', { name: 'Next' }).click();

    // Step 3: In the pop-up, select Forward Mode to Bridge
    const popup = page.locator('.ssid-popup');
    await expect(popup).toBeVisible();

    await popup.getByLabel('Forward Mode').selectOption('Bridge');

    // Step 4: Set VLAN as per needs
    await popup.getByLabel('VLAN').fill('100'); // Example VLAN ID

    // Submit
    await popup.getByRole('button', { name: 'Submit' }).click();

    // Assertion: Verify SSID appears in the list with Bridge mode
    await expect(page.getByText('MyNetwork - Bridge')).toBeVisible();
  });

});