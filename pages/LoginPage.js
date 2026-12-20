
class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = page.locator(
      'input[name="username"]'
    );

    this.passwordInput = page.locator(
      'input[name="password"]'
    );

    this.loginButton = page.getByRole(
      'button',
      { name: /login|log in/i }
    );
  }

  async open() {
    await this.page.goto('/user/login');
  }

  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
