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

test.describe('Wireless SSID Management', () => {
  test('Set SSID Broadcast Schedule flow', async ({ page }) => {
    // Step 1: Go to Wireless → Schedule
    await page.goto('https://new.cloud.netstream.net.in/pages/wireless/basic');
    // Step 2: Click the Clock icon
    await page.getByRole('button', { name: 'Set Broadcast Schedule' }).click();
    // Step 3: Enable broadcasting schedule for required weekdays
    const scheduleForm = page.locator('.ssid-schedule-form');
    await expect(scheduleForm).toBeVisible();
    // Example: Enable weekdays Monday–Friday
    const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    for (const day of weekdays) {
      await scheduleForm.getByLabel(day).check();}
    // Apply schedule
    await scheduleForm.getByRole('button', { name: 'Apply Schedule' }).click();
    // Assertion: Verify schedule applied successfully
    await expect(page.getByText('Schedule applied successfully')).toBeVisible();
  });

});