import { test, expect } from '@playwright/test';

const protectedUserRoutes = [
  '/publicaciones',
  '/perfil',
  '/publicaciones/123/comentarios',
];

const adminRoutes = ['/admin-panel', '/estadisticas'];

test.describe('Guards sin sesión activa', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  for (const route of [...protectedUserRoutes, ...adminRoutes]) {
    test(`bloquea acceso directo a ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/\/login/, { timeout: 15000 });
    });
  }
});

test.describe('Guards con sesión de usuario reutilizada', () => {
  for (const route of ['/publicaciones', '/perfil']) {
    test(`permite acceder a ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(new RegExp(`${route.replace('/', '\\/')}(?:$|\\/)`), {
        timeout: 15000,
      });
    });
  }

  test('deniega acceso a rutas de administrador', async ({ page }) => {
    for (const adminRoute of adminRoutes) {
      const deniedStatuses: number[] = [];
      const onResponse = (res: { status: () => number }) => {
        const status = res.status();
        if (status === 401 || status === 403) {
          deniedStatuses.push(status);
        }
      };

      page.on('response', onResponse);
      try {
        await page.goto(adminRoute, { waitUntil: 'domcontentloaded' });
        await page.waitForLoadState('load').catch(() => {});

        const pathname = new URL(page.url()).pathname;
        const leftAdminRoute = !pathname.startsWith(adminRoute);
        const gotForbiddenOrUnauthorized = deniedStatuses.length > 0;

        expect(
          leftAdminRoute || gotForbiddenOrUnauthorized,
          `Se permitió el acceso a ${adminRoute} sin bloqueo de guard ni 401/403`
        ).toBeTruthy();
      } finally {
        page.off('response', onResponse);
      }
    }
  });
});