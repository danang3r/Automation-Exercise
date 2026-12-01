import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly quantityField: Locator;
  readonly addToCart: Locator;
  readonly viewCart: Locator;
  readonly continueShopping: Locator;
  readonly productName: Locator;
  readonly category: Locator;
  readonly price: Locator;
  readonly availability: Locator;
  readonly condition: Locator;
  readonly brand: Locator;

  constructor(page: Page) {
    this.page = page;

    this.quantityField = page.locator("//input[@name='quantity']");
    this.addToCart = page.getByRole('button', { name: /Add to cart$/ });
    this.viewCart = page.locator('#cartModal').getByRole('link', { name: 'View Cart', exact: true });
    this.continueShopping = page
      .locator('#cartModal')
      .getByRole('button', { name: 'Continue Shopping', exact: true });
    this.productName = page.locator("//div[@class='product-information']/h2");
    this.category = page.locator("(//div[@class='product-information']/p)[1]");
    this.price = page.locator("//div[@class='product-information']/span/span");
    this.availability = page.locator("(//div[@class='product-information']/p)[2]");
    this.condition = page.locator("(//div[@class='product-information']/p)[3]");
    this.brand = page.locator("(//div[@class='product-information']/p)[4]");
  }
}
