import { test, expect } from '@playwright/test';

test('Verificar el título de GitHub', async ({ page }) => {
  await page.goto('https://github.com/');
  // verificamos que el título contenga "GitHub"
  await expect(page).toHaveTitle(/GitHub/);
});