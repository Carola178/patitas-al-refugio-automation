import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

const validEmail = process.env.TEST_USER_EMAIL!;
const validUsername = process.env.TEST_USER_USERNAME ?? 'jpablocasta';
const validPassword = process.env.TEST_USER_PASSWORD!;

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login - Camino feliz', () => {
  test('debería iniciar sesión y navegar a publicaciones', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(validEmail, validPassword);

    await expect(page).toHaveURL(/publicaciones/);
  });
});

test.describe('Login - Casos negativos', () => {
  const negativeCases = [
    {
      name: 'contraseña incorrecta con mail válido',
      identifier: validEmail,
      password: 'PasswordIncorrecta123!',
    },
    {
      name: 'contraseña incorrecta con usuario válido',
      identifier: validUsername,
      password: 'PasswordIncorrecta123!',
    },
    {
      name: 'mail inexistente',
      identifier: 'noexiste_qa@ejemplo.com',
      password: validPassword,
    },
    {
      name: 'usuario inexistente',
      identifier: 'usuario_inexistente_qa',
      password: validPassword,
    },
  ];

  for (const scenario of negativeCases) {
    test(`no debería iniciar sesión con ${scenario.name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.submitLogin(scenario.identifier, scenario.password);

      await expect(page).toHaveURL(/\/login/);
      await expect(loginPage.retryButton).toBeVisible();
      await loginPage.dismissErrorModal();
      await expect(loginPage.retryButton).toBeHidden();
    });
  }
});