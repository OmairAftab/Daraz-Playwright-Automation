
class HomePage {
  constructor(page) {
    this.page = page;

    // Search box locator
    this.searchBox = page.locator(
      'input[placeholder="Search in Daraz"]'
    );
  }

  async open() {
    await this.page.goto('/');
  }

  async searchProduct(productName) {
    await this.searchBox.fill(productName);
    await this.searchBox.press('Enter');
  }

  async verifySearchBox() {
    await this.searchBox.waitFor({
      state: 'visible'
    });
  }
}

module.exports = { HomePage };
