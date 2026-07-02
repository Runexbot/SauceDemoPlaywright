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

  async verifyFirstItemIsMostExpensive() {
    const pricesText = await this.itemPrices.allInnerTexts();
    const prices = pricesText.map(price => parseFloat(price.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);
  }

  async addItemToCartByIndex(index: number) {
    const addToCartBtn = this.inventoryItems.nth(index).locator('button');
    await addToCartBtn.click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

