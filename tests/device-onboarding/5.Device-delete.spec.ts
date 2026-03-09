import { test, expect } from '@playwright/test';

test('Device Delete - valid flow', async ({ page }) => {
  // Navigate to Access Point
  await page.goto('/device/access-point');

  // Select device
  await page.click('css=[data-testid="device-checkbox"]'); // adjust selector

  // Click Bulk Action
  await page.click('text=Bulk Action');

  // Choose Delete Selected
  await page.click('text=Delete Selected');

  // Confirm deletion
  await page.click('text=Confirm');

  // Assert success
  await expect(page.locator('.success-message')).toHaveText('Device deleted successfully');
  await expect(page.locator('.device-list')).not.toContainText('TestDevice01');
});
test('Device Delete - cancel flow', async ({ page }) => {
  await page.goto('/device/access-point');

  // Select device
  await page.click('css=[data-testid="device-checkbox"]');

  // Click Bulk Action
  await page.click('text=Bulk Action');

  // Choose Delete Selected
  await page.click('text=Delete Selected');

  // Cancel deletion
  await page.click('text=Cancel');

  // Assert device still exists
  await expect(page.locator('.device-list')).toContainText('TestDevice01');
});