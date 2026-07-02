import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly subtotalValue: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.subtotalValue = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillCustomerInfo(firstName: string, lastName: string, zip: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(zip);
    await this.continueButton.click();
  }

  async verifyTotalCalculation() {
    const subtotalString = await this.subtotalValue.innerText();
    const taxString = await this.taxLabel.innerText();
    const totalString = await this.totalLabel.innerText();

    const itemTotal = parseFloat(subtotalString.split('$')[1]);
    const tax = parseFloat(taxString.split('$')[1]);
    const displayedTotal = parseFloat(totalString.split('$')[1]);

    const calculatedTotal = itemTotal + tax;
    expect(displayedTotal).toBeCloseTo(calculatedTotal, 2);
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async verifyOrderCompletion() {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}

