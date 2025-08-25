const { test, expect } = require('@playwright/test');

test('first one', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Forms').first().dblclick();
    //await page.getByTitle('Form Layouts').click();
    await page.waitForTimeout(1000);
    // await page.getByRole('checkbox', { name: "Remember me" }).check();
    //await page.waitForTimeout(1000);
    //dropdown options
    const optionList = await page.locator('nb-option-list option-list');
    //await optionList.filter({ hasText: "Cosmic" }).click();
    await optionList.filter({ hasText: "Corporate" }).click();
    //await optionList.textContent();
    //await page.getByTitle('Modal & Overlays Layouts').click();
    await page.getByTitle('Tooltip').click();
    await page.locator('nb-card-header', { hasText: "Tooltip Placements" })
    await page.locator('nbtooltip').first().click();







});
