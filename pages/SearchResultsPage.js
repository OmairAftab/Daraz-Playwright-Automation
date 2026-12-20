
class SearchResultsPage {
  constructor(page) {
    this.page = page;

    this.productItems = page.locator(
      '[data-qa-locator="product-item"]'
    );

    this.pageBody = page.locator('body');
  }

  async waitForResultsPage() {
    await this.page.waitForURL(/catalog/);
  }

  async verifyPageLoaded() {
    await this.pageBody.waitFor({
      state: 'visible'
    });
  }

  async getProductCount() {
    return await this.productItems.count();
  }
}

module.exports = { SearchResultsPage };
