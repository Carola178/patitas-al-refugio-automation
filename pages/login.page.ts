import { Page, Locator, expect } from '@playwright/test';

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
    this.emailInput = page.getByRole('textbox', { name: /usuario o correo electrónico/i }).or(page.getByLabel(/usuario o correo electrónico/i));
    this.passwordInput = page.locator('input[type="password"]');
    this.submitButton = page.locator('button[type="submit"]');
    this.goToPostsButton = page.getByRole('button', { name: /ir a publicaciones/i });
    this.errorDialog = page.getByRole('dialog');
    this.retryButton = page.getByRole('button', { name: /volver a intentar/i });
  }

  async goto() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/\/login/, { timeout: 15000 });
    await expect(this.emailInput).toBeVisible({ timeout: 15000 });
    await expect(this.passwordInput).toBeVisible({ timeout: 15000 });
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