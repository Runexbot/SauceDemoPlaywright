import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly itemPrices: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.cartIcon = page.getByTestId('shopping-cart-link');
  }

  async verifyOnPage() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async sortByPriceHighToLow() {
    await this.sortDropdown.selectOption('hilo');
  }

  async verifyArrayofPricesSameAsSortedPrices() {
    const pricesText = await this.itemPrices.allInnerTexts();
    const numericPrices = pricesText.map(price => parseFloat(price.replace('$', '')));
    const sortedPrices = [...numericPrices].sort((a, b) => b - a);
    expect(numericPrices).toEqual(sortedPrices);
  }

  async addItemToCartByIndex(index: number) {
    const addToCartButton = this.inventoryItems.nth(index).locator('button');
    await addToCartButton.click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

