import { test, expect } from '@playwright/test';

test('Move Device - valid flow', async ({ page }) => {
  // Navigate to Access Point
  await page.goto('/device/access-point');

  // Select device(s)
  await page.click('css=[data-testid="device-checkbox"]'); // adjust selector

  // Click Move
  await page.click('text=Move');

  // Select source and target networks
  await page.selectOption('select[name="sourceNetwork"]', 'NetworkA');
  await page.selectOption('select[name="targetNetwork"]', 'NetworkB');

  // Confirm move
  await page.click('css=[data-testid="confirm-move"]'); // arrow button

  // Assert success
  await expect(page.locator('.success-message')).toHaveText('Device moved successfully');
  await expect(page.locator('.network-list')).toContainText('NetworkB');
});