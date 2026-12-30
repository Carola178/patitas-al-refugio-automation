import { test, expect } from '@playwright/test';

const adminRoutes = ['/admin-panel', '/estadisticas'];

test.describe('Guards con sesión de administrador', () => {
  for (const route of adminRoutes) {
    test(`permite acceder a ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(new RegExp(`${route.replace('/', '\\/')}(?:$|\\/)`), {
        timeout: 15000,
      });
    });
  }
});