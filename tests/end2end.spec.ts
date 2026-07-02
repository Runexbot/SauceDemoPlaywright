import { test} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Sauce Demo Automation Suite', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
  });

  test('Customer Login - Valid Credentials', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.verifyOnPage();
  });

  test('Customer Login - Invalid Credentials', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await loginPage.verifyErrorDisplayed('Epic sadface: Sorry, this user has been locked out.');
  });

  test('End-to-End Checkout Flow with Math Assertion', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(1);   
    await inventoryPage.goToCart();
    await page.getByTestId('checkout').click();
    await checkoutPage.fillCustomerInfo('Francesco', 'Jovan', '12345');
    await checkoutPage.verifyTotalCalculation();
    await checkoutPage.finishCheckout();
    await checkoutPage.verifyOrderCompletion();
  });

  test('Sorting Functionality - High to Low', async () => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.sortByPriceHighToLow();
    await inventoryPage.verifyArrayofPricesSameAsSortedPrices();
  });
  
});
