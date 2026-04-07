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

test('Device Delete - valid flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/ap');
  await page.locator('input[type="checkbox"]').nth(1).click();
  await page.click('text=Bulk Action');
  await page.click('text=Delete Selected');
  await page.click('text=YES, DELETE IT');
  await expect(page.locator('.success-message')).toHaveText('Device deleted successfully');
  await expect(page.locator('.device-list')).not.toContainText('SN12131231');
});
test('Device Delete - cancel flow', async ({ page }) => {
  await page.goto('https://new.cloud.netstream.net.in/pages/ap');
  await page.locator('input[type="checkbox"]').nth(1).click();
  await page.click('text=Bulk Action');
  await page.click('text=Delete Selected');
  await page.click('text=KEEP IT');
  await expect(page.locator('.device-list')).toContainText('Sn12122121');
});