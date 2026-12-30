import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { LoginPage } from '../pages/login.page';

const userAuthFile = path.resolve('playwright/.auth/user.json');
const adminAuthFile = path.resolve('playwright/.auth/admin.json');

setup('autenticar usuario estándar y guardar sesión', async ({ page }) => {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;

  if (!email || !password) {
    throw new Error('Faltan TEST_USER_EMAIL o TEST_USER_PASSWORD en .env');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(page).toHaveURL(/\/publicaciones/, { timeout: 20000 });

  const cookies = await page.context().cookies();
  expect(cookies.some((cookie) => cookie.name === 'Token')).toBeTruthy();

  await page.context().storageState({ path: userAuthFile });
});

setup('autenticar administrador y guardar sesión', async ({ page }) => {
  const email = process.env.TEST_ADMIN_EMAIL;
  const password = process.env.TEST_ADMIN_PASSWORD;

  if (!email || !password) {
    setup.skip(true, 'Faltan TEST_ADMIN_EMAIL o TEST_ADMIN_PASSWORD en .env');
    return;
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(email, password);

  await expect(page).toHaveURL(/\/publicaciones/, { timeout: 20000 });

  const cookies = await page.context().cookies();
  expect(cookies.some((cookie) => cookie.name === 'Token')).toBeTruthy();

  await page.context().storageState({ path: adminAuthFile });
});