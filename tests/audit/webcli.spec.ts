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

test.describe('Device Report', () => {
  test('Positive flow: check bulk device upload status',async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/pages/audit/webcli');
    await page.waitForLoadState('networkidle');
    await page.locator('text=Select Device').click();
    await page.waitForTimeout(500);
    await page.locator('text=SN12131231').last().click();
    await page.getByText('Close').click();});
});