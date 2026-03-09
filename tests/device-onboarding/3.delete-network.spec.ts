import { test, expect } from '@playwright/test';

test('Delete Network - valid flow', async ({ page }) => {
  // Navigate to Networks page
  await page.goto('/networks');

  // Open Actions menu
  await page.click('text=Actions');

  // Click Delete icon
  await page.click('css=[data-testid="delete-network"]'); // adjust selector

  // Confirm deletion
  await page.click('text=Confirm');

  // Assert success
  await expect(page.locator('.success-message')).toHaveText('Network deleted successfully');
  await expect(page.locator('.network-list')).not.toContainText('TestNetwork01');
});