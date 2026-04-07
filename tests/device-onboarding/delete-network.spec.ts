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

test('Delete Network - valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/networks');
  // Wait until the table and the row with TestNetwork01 is visible
  const row = page.getByRole('row', { name: /TestNetwork01/i });
  await expect(row).toBeVisible();
  // click delete icon (3rd icon in actions column)
  await row.locator('img').last().click();
  // await page.click('css=[data-testid="delete-icon"]'); // adjust selector
  await page.click('text=YES, DELETE IT'); // confirm deletion
  await expect(page.locator('.success-message')).toHaveText('Network deleted successfully');
  await expect(page.locator('.network-list')).not.toContainText('TestNetwork01');
});