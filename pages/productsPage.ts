import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly specialOfferLogo: Locator;
  readonly searchProductField: Locator;
  readonly searchSubmitButton: Locator;
  readonly searchedProductsHeader: Locator;
  readonly viewFirstProduct: Locator;
  readonly allProductsList: Locator;


  constructor(page: Page) {
    this.page = page;

    this.specialOfferLogo = page.locator("//img[@id='sale_image']");
    this.searchProductField = page.getByPlaceholder('Search Product');
    this.searchSubmitButton = page.locator("//button[@id='submit_search']");
    this.searchedProductsHeader = page.getByRole('heading', { name: 'Searched Products', exact: true });
    this.viewFirstProduct = page.getByRole('link', { name: /View Product$/ }).first();
    this.allProductsList = page.locator("//div[@class='features_items']");
  }
}
