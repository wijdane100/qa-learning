const { expect } = require('@playwright/test');

async function safeClick(locator) {
  await expect(locator).toBeVisible();
  await expect(locator).toBeEnabled();
  await locator.click();
}

module.exports = { safeClick };