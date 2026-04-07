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

test.describe('Wireless Radio Planning', () => {

  test('Configure Radio On/Off flow', async ({ page }) => {
    // Step 1: Go to Wireless → Radio Planning Tab
    await page.goto('/wireless/radio-planning');

    // Step 2: Edit 2.4 GHz / 5 GHz settings
    await page.getByRole('button', { name: 'Edit 2.4 GHz' }).click();

    // Step 3: Configure Radios ON/OFF
    const popup = page.locator('.radio-config-popup');
    await expect(popup).toBeVisible();

    await popup.getByLabel('Radio Status').check(); // Example: turn ON

    // Step 4: Save
    await popup.getByRole('button', { name: 'Save' }).click();

    // Assertion: Verify radio status updated
    await expect(page.getByText('Radio ON')).toBeVisible();
  });

  test('Configure Radio Channel-Width flow', async ({ page }) => {
    // Step 1: Go to Wireless → Radio Planning Tab
    await page.goto('/wireless/radio-planning');

    // Step 2: Edit 2.4 GHz / 5 GHz settings
    await page.getByRole('button', { name: 'Edit 5 GHz' }).click();

    // Step 3: Configure Channel-width
    const popup = page.locator('.radio-config-popup');
    await expect(popup).toBeVisible();

    await popup.getByLabel('Channel Width').selectOption('40 MHz');

    // Step 4: Save
    await popup.getByRole('button', { name: 'Save' }).click();

    // Assertion: Verify channel width updated
    await expect(page.getByText('Channel Width: 40 MHz')).toBeVisible();
  });

});