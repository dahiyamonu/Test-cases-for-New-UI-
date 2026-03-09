import { test, expect } from '@playwright/test';

test('Device Registration - manual valid flow', async ({ page }) => {
  // Navigate to Access Point
  await page.goto('/device/access-point');

  // Select network and click Add
  await page.click('css=[data-testid="select-network"]');
  await page.click('text=Add');

  // Choose Manual mode
  await page.click('css=[data-testid="mode-manual"]');

  // Enter serial number and alias
  await page.fill('input[name="serialNumber"]', 'SN123456789');
  await page.fill('input[name="alias"]', 'TestDevice01');

  // Click Add Device
  await page.click('text=Add Device');

  // Assert success
  await expect(page.locator('.success-message')).toHaveText('Device added successfully');
  await expect(page.locator('.device-list')).toContainText('TestDevice01');
});