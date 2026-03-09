import { test, expect } from '@playwright/test';

test('Cloud WebCli - valid command flow', async ({ page }) => {
  // Navigate to Access Point
  await page.goto('/device/access-point');

  // Open WebCli
  await page.click('text=WebCli');

  // Enter valid command
  await page.fill('input[name="command"]', 'ping -c 5 abc.com');

  // Send to cloud
  await page.click('text=Send');

  // Assert output
  await expect(page.locator('.webcli-output')).toContainText('ping statistics');
});