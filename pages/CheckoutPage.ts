import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueBtn: Locator;
  readonly finishBtn: Locator;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueBtn = page.getByTestId('continue');
    this.finishBtn = page.getByTestId('finish');
    this.itemTotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillCustomerInfo(firstName: string, lastName: string, zip: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(zip);
    await this.continueBtn.click();
  }

  async verifyTotalCalculation() {
    const itemTotalStr = await this.itemTotalLabel.innerText();
    const taxStr = await this.taxLabel.innerText();
    const totalStr = await this.totalLabel.innerText();

    const itemTotal = parseFloat(itemTotalStr.split('$')[1]);
    const tax = parseFloat(taxStr.split('$')[1]);
    const displayedTotal = parseFloat(totalStr.split('$')[1]);

    const calculatedTotal = itemTotal + tax;
    expect(displayedTotal).toBeCloseTo(calculatedTotal, 2);
  }

  async finishCheckout() {
    await this.finishBtn.click();
  }

  async verifyOrderCompletion() {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}

