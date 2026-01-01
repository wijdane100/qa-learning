const { expect } = require('@playwright/test');
const { safeClick } = require('./ui.helper');

async function addProductToCart(page, productName) {
const product = page
    .locator('.item-box')
    .filter({ hasText: productName });

const addToCartBtn = product.getByRole('button', { name: 'Add to cart' });

await safeClick(addToCartBtn);
};

async function verifyPrice(page, productName, qteExpected, priceExpected) {
    const product = page
        .locator('tr')
        .filter({ hasText: productName });

    const qteTxt = await product.locator('.qty-input').inputValue();
    const qte = parseInt(qteTxt);

    const priceTxt = await product.locator('.product-unit-price').textContent(); // 
    const price = parseFloat(priceTxt.replace('$', '').trim());

    // Calculer le total attendu
    const expectedTotal = qte * price;

    const totalTxt = await product.locator(".product-subtotal").textContent();
    const total = parseFloat(totalTxt.replace('$', '').trim());
    // Vérification
    expect(total).toBeCloseTo(expectedTotal, 2); // tolérance 2 décimales
}

module.exports = { addProductToCart, verifyPrice };
