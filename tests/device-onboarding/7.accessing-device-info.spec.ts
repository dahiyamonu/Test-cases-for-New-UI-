import { test, expect } from '@playwright/test';

test('Access Device Info - valid flow', async ({ page }) => {
  // Navigate to Access Point
  await page.goto('/device/access-point');

  // Click serial number of AP
  await page.click('css=[data-testid="device-serial"]'); // adjust selector

  // Assert device info is visible
  await expect(page.locator('.device-info')).toBeVisible();
  await expect(page.locator('.device-info')).toContainText('Serial Number');
  await expect(page.locator('.device-info')).toContainText('Alias');
});