import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  readonly proceedToCheckoutButton: Locator;
  readonly product1: Locator;
  readonly product2: Locator;
  readonly randomAddedProduct: Locator;
  readonly product1Quantity: Locator;
  readonly subscriptionField: Locator;
  readonly successfulSubscribeAlert: Locator;
  readonly subscribeButton: Locator;
  readonly deleteCartQuantity: Locator;
  readonly registerOrLoginCheckoutButton: Locator;
  
  
  constructor(page: Page) {
    this.page = page;

    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout', { exact: true });
    this.product1 = page.locator("#product-1");
    this.product2 = page.locator("#product-2");
    this.randomAddedProduct = page.locator(".cart_product");
    this.product1Quantity = this.product1.locator('.cart_quantity button');
    this.subscriptionField = page.getByPlaceholder('Your email address');
    this.successfulSubscribeAlert = page.locator("//div[@class='alert-success alert']");
    this.subscribeButton = page.locator('#subscribe');
    this.deleteCartQuantity = page.locator(".cart_quantity_delete");
    this.registerOrLoginCheckoutButton = page.getByRole('link', { name: /Register \/ Login$/ });
  }
};
