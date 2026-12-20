
class CartPage {
  constructor(page) {
    this.page = page;

    this.cartHeading = page.getByRole(
      'heading',
      { name: /cart|shopping cart/i }
    );

    this.pageBody = page.locator('body');
  }

  async open() {
    await this.page.goto('/cart/');
  }

  async verifyCartPage() {
    await this.pageBody.waitFor({
      state: 'visible'
    });
  }

  async getCartHeadingCount() {
    return await this.cartHeading.count();
  }
}

module.exports = { CartPage };
