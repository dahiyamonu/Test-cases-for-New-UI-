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

  test('View SSID details flow', async ({ page }) => {
    // Step 1: Go to Wireless → Actions
    await page.goto('https://new.cloud.netstream.net.in/pages/wireless/basic');
    // Step 2: Click the Eye icon to view SSID details
    await page.getByRole('button', { name: 'View SSID' }).click();
    // Step 3: Verify SSID details are visible
    const detailsPanel = page.locator('.ssid-details');
    await expect(detailsPanel).toBeVisible();
    // Optional: Validate specific fields
    await expect(detailsPanel.getByText('SSID Name')).toBeVisible();
    await expect(detailsPanel.getByText('Security Type')).toBeVisible();
    // Close the tab using Cross icon
    await page.getByRole('button', { name: 'Close' }).click();
    // Assertion: Ensure details panel is closed
    await expect(detailsPanel).toBeHidden();
  });
  test('Edit SSID flow', async ({ page }) => {
    // Step 1: Go to Wireless → Actions
    await page.goto('/wireless/actions');
    // Step 2: Click the Pencil icon
    await page.getByRole('button', { name: 'Edit SSID' }).click();
    // Step 3: Update required details
    const editForm = page.locator('.ssid-edit-form');
    await editForm.getByLabel('SSID Name').fill('UpdatedSSID');
    await editForm.getByLabel('Password').fill('NewSecurePass456');
    // Submit update
    await editForm.getByRole('button', { name: 'Update' }).click();
    // Assertion: Verify SSID was updated successfully
    await expect(page.getByText('UpdatedSSID')).toBeVisible();
  });

});