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

test('Add Network - valid flow', async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/pages/networks');
    await page.getByText('ADD').click();
    await page.getByPlaceholder('Enter network name').fill('TestNetwork03');
    await page.locator('text=Select a Timezone').click();
    await page.waitForTimeout(500);
    await page.locator('text=(GMT -01:00) GMT+1').last().click();
    await page.locator('text=Select network type').click();
    await page.waitForTimeout(500);
    await page.locator('text=Cloud + AP').last().click();
    await page.locator('text=Select a scenario').click();
    await page.waitForTimeout(500);
    await page.locator('text=Education').last().click();
    await page.getByPlaceholder('Default SSID').fill('TestSSID01');
    await page.getByRole('button', { name: 'CREATE' }).click();
    await expect(page.locator('text=Network')).toBeVisible();
});