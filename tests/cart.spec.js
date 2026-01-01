const { test, expect } = require('@playwright/test');
const { addProductToCart } = require('./helpers/cart.helper');

test.describe('Tests du panier Demo Web Shop', () => {

  // Avant chaque test, on ouvre la page principale
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
  });


  test('Ajouter un produit au panier', async ({ page }) => {
    await addProductToCart(page, "14.1-inch Laptop");   // 1️⃣ Cliquer sur un produit (ex: "14.1-inch Laptop")
    
    // 4️⃣ Aller au panier
    await page.click('a:has-text("Shopping cart")');

    // 5️⃣ Vérifier que le produit est bien dans le panier
    await expect(page.locator('td.product a:has-text("14.1-inch Laptop")')).toBeVisible();
  });

});
