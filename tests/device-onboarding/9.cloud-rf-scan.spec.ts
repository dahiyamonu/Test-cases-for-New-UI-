import { test, expect } from '@playwright/test';

test('Cloud RF Scan - valid flow', async ({ page }) => {
  // Navigate to Access Point
  await page.goto('/device/access-point');

  // Open RF Scan
  await page.click('text=RF Scan');

  // Initiate RF Scan
  await page.click('text=Initiate RF Scan');

  // Grant permission
  await page.click('text=Allow');

  // Assert results
  await expect(page.locator('.rfscan-results')).toBeVisible();
  await expect(page.locator('.rfscan-results')).toContainText('Signal Strength');
});