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

test.describe('Firmware Management', () => {
  test('Firmware Upgrade from Cloud flow - Happy Path', async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/pages/firmware');
    await expect(page.getByText('Firmware List')).toBeVisible();
    const firmwareRow = page.locator('tbody tr').filter({hasText: 'airos-mt76-1.0.1.tar.gz'});
    await firmwareRow.locator('button').click();
    await expect(page.getByText('Firmware Upload')).toBeVisible();
    await expect(page.getByText('Device Loaded successfully.')).toBeVisible();
    const networkDropdown = page.locator('select');
    await networkDropdown.waitFor({ state: 'visible' });
    await networkDropdown.selectOption({ label: 'TestNetwork' });
    await page.waitForSelector('tbody tr', { timeout: 10000 });
    const deviceRow = page.locator('tbody tr').filter({hasText: 'SN12131231'});
    await expect(deviceRow).toBeVisible();
    const checkbox = deviceRow.locator('input[type="checkbox"]');
    await checkbox.check();
    const uploadBtn = page.getByRole('button', { name: 'UPLOAD' });
    await expect(uploadBtn).toBeEnabled();
    await uploadBtn.click();
    await expect(page.getByText('Firmware Upload Confirmation')).toBeVisible();
    await page.getByRole('button', { name: 'YES, UPLOAD IT' }).click();
    await expect(page.getByText(/upload/i)).toBeVisible();
  });

});