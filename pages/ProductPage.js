
class ProductPage {
  constructor(page) {
    this.page = page;

    this.productTitle = page.locator('h1');

    this.addToCartButton = page.getByRole(
      'button',
      { name: /add to cart/i }
    );
  }

  async verifyProductTitle() {
    await this.productTitle.waitFor({
      state: 'visible'
    });
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async getProductName() {
    return await this.productTitle.innerText();
  }
}

module.exports = { ProductPage };
