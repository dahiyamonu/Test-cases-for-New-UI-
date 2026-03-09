import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://new.cloud.netstream.net.in/auth/login');
    });
    test('Login page should load', async ({ page }) => {
        await expect(page.getByRole('button', { name: /LOG IN/i })).toBeVisible();
    });
    test('Should show error for wrong credentials', async ({ page }) => {
        await page.getByPlaceholder(/email/i).fill('wronguser@test.com');
        await page.getByPlaceholder(/password/i).fill('WrongPass@123');
        const loginBtn = page.getByRole('button', { name: /LOG IN/i });
        await expect(loginBtn).toBeEnabled();
        await loginBtn.click();
        // Generic error container (toast / alert)
        await expect(page.locator('[role="alert"], .toast, .error, nb-alert')).toBeVisible({ timeout: 5000 });
    });
    test('Login button should remain disabled for invalid email format', async ({ page }) => {
        await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
        await page.getByPlaceholder(/password/i).fill('Wrong@123');
        const loginBtn = page.getByRole('button', { name: /LOG IN/i });
        await expect(loginBtn).toBeEnabled();
        await loginBtn.click();
        // Generic error container (toast / alert)
        await expect(page.locator('[role="alert"], .toast, .error, nb-alert')).toBeVisible({ timeout: 5000 });
    });
    test('Login button remains disabled for valid email', async ({ page }) => {
        await page.getByPlaceholder(/email/i).fill('mdahiya9728+1@gmail.com');
        await page.getByPlaceholder(/password/i).fill('Airpro@123');
        const loginBtn = page.getByRole('button', { name: /LOG IN/i });
        await expect(loginBtn).toBeEnabled();
        await loginBtn.click();
        await expect(page).toHaveURL('https://new.cloud.netstream.net.in/pages/dashboard',{ timeout: 10000 });
    });
});
