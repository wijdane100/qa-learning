const { safeClick } = require('./ui.helper');

async function addProductToCart(page, productName) {
const product = page
    .locator('.item-box')
    .filter({ hasText: productName });

const addToCartBtn = product.getByRole('button', { name: 'Add to cart' });

await safeClick(addToCartBtn);
}

module.exports = { addProductToCart };
