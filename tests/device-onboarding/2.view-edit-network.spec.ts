import { test, expect } from '@playwright/test';

test('View Network - valid flow', async ({ page }) => {
  // Navigate to Networks page
  await page.goto('/networks');
  // Open Actions menu
  await page.click('text=Actions');
  // Click Eye icon
  await page.click('css=[data-testid="view-network"]'); // adjust selector
  // Assert details are visible
  await expect(page.locator('.network-details')).toBeVisible();
  // Close details
  await page.click('css=[data-testid="close-details"]'); // adjust selector
  await expect(page.locator('.network-details')).toBeHidden();
});
test('Edit Network - valid flow', async ({ page }) => {
  await page.goto('/networks');
  // Open Actions menu
  await page.click('text=Actions');
  // Click Pencil icon
  await page.click('css=[data-testid="edit-network"]'); // adjust selector
  // Update details
  await page.fill('textarea[name="description"]', 'Updated description');
  await page.click('text=Update');
  // Assert success
  await expect(page.locator('.success-message')).toHaveText('Network updated successfully');
  await expect(page.locator('.network-list')).toContainText('Updated description');
});