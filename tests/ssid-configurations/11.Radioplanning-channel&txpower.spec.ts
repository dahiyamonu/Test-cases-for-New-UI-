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

  test('Configure Radio Planning - Channel & Txpower flow', async ({ page }) => {
    // Step 1: Go to Wireless → Radio Planning Tab
    await page.goto('/wireless/radio-planning');

    // Step 2: Edit your radios
    await page.getByRole('button', { name: 'Edit Radio' }).click();

    // Step 3: In the pop-up, configure radios
    const popup = page.locator('.radio-config-popup');
    await expect(popup).toBeVisible();

    // Example: Set channel and Tx power
    await popup.getByLabel('Channel').selectOption('6');
    await popup.getByLabel('Tx Power (dBm)').fill('20');

    // Step 4: Save configurations
    await popup.getByRole('button', { name: 'Save Configurations' }).click();

    // Assertion: Verify radio settings updated successfully
    await expect(page.getByText('Radio configuration saved')).toBeVisible();
  });

});