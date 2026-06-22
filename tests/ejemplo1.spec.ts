import { test, expect } from '@playwright/test';

test('Verificar el título de Wikipedia', async ({ page }) => {
  await page.goto('https://es.wikipedia.org/');
  // verificamos que el título contenga "Wikipedia"
  await expect(page).toHaveTitle(/Wikipedia/);
});