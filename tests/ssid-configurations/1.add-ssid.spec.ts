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

test('Add SSID flow (Stable Version)', async ({ page }) => {

    // Navigate to SSID page
    await page.goto('https://new.cloud.netstream.net.in/pages/wireless/basic');

    // Click Add button
    await page.getByRole('button', { name: 'Add' }).click();

    // Select Network ID
    await expect(page.getByText('Select a Network ID')).toBeVisible();
    await page.getByText('Select a Network ID').click();
    await page.locator('nb-option:has-text("TestNetwork")').click();

    // Next
    await page.getByRole('button', { name: 'Next' }).click();

    // Generate unique SSID to avoid duplicate issues
    const ssid = `TestSSID-${Date.now()}`;
    await page.getByLabel('SSID').fill(ssid);

    // Hidden dropdown
    await page.getByText('Hidden').click();
    await page.getByRole('option', { name: 'No (Broadcast)' }).click();

    // Forward Mode dropdown
    await page.getByText('Forward Mode').click();
    await page.getByRole('option', { name: 'Bridge' }).click();

    // VLAN
    await page.getByLabel(/VLAN ID/i).fill('1');

    // Encryption Mode
    await page.getByText('Encryption Mode').click();
    await page.getByRole('option', { name: 'OPEN' }).click();

    // Bands selection
    await page.getByLabel('2.4 GHz').check();
    await page.getByLabel('5 GHz').check();

    // Handle 5G-Prior Access toggle if needed
    const enabledToggle = page.getByText('Enabled');
    if (!(await enabledToggle.isVisible())) {
      const toggleButton = page.getByText('5G-Prior Access');
      if (await toggleButton.isVisible()) {
        await toggleButton.click();
      }
    }

    // Step Navigation with validations
    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('NAT Config')).toBeVisible();

    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('QoS/Limits')).toBeVisible();

    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Radius Config')).toBeVisible();

    await page.getByRole('button', { name: 'Next' }).click();
    await expect(page.getByText('Summary')).toBeVisible();

    // Final validation
    await expect(page.getByText(ssid)).toBeVisible();
  });
