import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly goToPostsButton: Locator;
  readonly errorDialog: Locator;
  readonly retryButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByRole('textbox', { name: 'Usuario o correo electrónico' });
    this.passwordInput = page.getByRole('textbox', { name: 'Contraseña' });
    this.submitButton = page.getByRole('button', { name: 'Ingresar →' });
    this.goToPostsButton = page.getByRole('button', { name: 'Ir a publicaciones →' });
    this.errorDialog = page.getByRole('dialog');
    this.retryButton = page.getByRole('button', { name: 'Volver a intentar' });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async submitLogin(identifier: string, password: string) {
    await this.emailInput.fill(identifier);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async login(email: string, password: string) {
    await this.submitLogin(email, password);
    await this.goToPostsButton.click();
  }

  async dismissErrorModal() {
    await this.retryButton.click();
  }
}