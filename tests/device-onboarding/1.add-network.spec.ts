import { test, expect } from '@playwright/test';

test('Add Network - valid flow', async ({ page }) => {
    test.beforeEach(async ({ page }) => {
    await page.goto('https://new.cloud.netstream.net.in/auth/login');
    await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
    await page.getByPlaceholder(/password/i).fill('airpro#123');
    const loginBtn = page.getByRole('button', { name: /log in/i });
    await expect(loginBtn).toBeEnabled();
    await loginBtn.click();
    await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard',{ timeout: 5000 });
    // Navigate to Networks page
    await page.goto('https://new.cloud.netstream.net.in/pages/networks');
    // Click ADD
    await page.click('text=ADD');
    // Fill required fields
    await page.fill('input[name="networkName"]', 'TestNetwork01');
    await page.selectOption('select[name="timezone"]', { label: '(GMT +05:30) Asia/Kolkata' });
    await page.selectOption('select[name="networkType"]', { label: 'Enterprise' });
    await page.selectOption('select[name="scenario"]', { label: 'Office' });
    await page.fill('input[name="defaultSSID"]', 'TestSSID01');
    // Optional description
    // await page.fill('textarea[name="description"]', 'This is a test network');
    // Click Create
    await page.click('text=CREATE');
    // Assert success
    await expect(page.locator('.success-message')).toHaveText('Network created successfully');
    await expect(page.locator('.network-list')).toContainText('TestNetwork01');
  });
});