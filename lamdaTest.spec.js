const { test, expect } = require('@playwright/test')


test('Write a product review', async ({ page }) => {
    // 1️⃣ Go to product page
    await page.goto(
        'https://ecommerce-playground.lambdatest.io/index.php?route=product/product&path=25&product_id=28',
        { waitUntil: 'domcontentloaded', timeout: 60000 }
    );

    // Debug screenshot
    await page.screenshot({ path: 'before-click.png', fullPage: true });

    // 2️⃣ Locate and click Reviews tab
    const reviewTab = page.locator('a[href="#tab-review"]');
    await reviewTab.waitFor({ state: 'visible', timeout: 10000 });
    await reviewTab.click();

    // 3️⃣ Fill review form
    await page.fill('#input-name', 'Playwright Tester');
    await page.fill('#input-review', 'Automated review using Playwright. Product looks amazing!');
    await page.click('input[name="rating"][value="5"]');

    // 4️⃣ Submit review
    await page.click('#button-review');

    // 5️⃣ Verify success
    await expect(page.locator('.alert-success')).toBeVisible();
});



test('perform registration of user', async ({ page }) => {
    await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/product&path=25&product_id=28');
    await page.waitForTimeout(1000)
    await page.getByRole('button', { name: " My account" }).hover()
    await page.locator(':text-is(" Register")').click()
    await page.screenshot({ path: 'pass1_screenshot.png' })
    //enter mandatory fields for registration
    await page.locator('#input-firstname').fill("hema1")
    await page.locator('#input-lastname').fill("uppara1")
    await page.locator('#input-email').fill("hema0931@gmail.com")
    await page.locator('#input-telephone').fill("123426789")
    await page.locator('#input-password').fill("hema93")
    await page.locator('#input-confirm').fill("hema93")
    //await expect(page.locator('input[type="checkbox"]')).toBeChecked()
    //await page.locator('//input[@type="checkbox" and @id="input-agree"]').click()
    await page.locator(':text(" I have read and agree to the ")').click()
    await page.screenshot({ path: 'pass2_screenshot.png' })
    await page.locator(':text-is("Continue")').click()
    await page.screenshot({ path: 'pass3_screenshot.png' })
});

test('perform complete buisness checkout for any product', async ({ page }) => {
    await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=product/product&path=25&product_id=28');
    await page.waitForTimeout(1000)
    await page.locator('//div[@class="flex-fill"]//input[@type="text"]').first().fill("apple")
    await page.screenshot({ path: 'pass4_screenshot.png' })
    //const ele = page.locator('.dropdown')
    //await ele.selectOption({ index: 1 })
    //await page.locator('.dropdown').first().click()
    await page.locator(':text-is("Search")').click()
    await page.waitForTimeout(1000)
    const images = await page.locator('//div[@class="image"]').first()
    await images.hover()
    await page.waitForTimeout(1000)
    await page.locator('div[@class="caption"]//h4[@class="title"]//a[text()="iPod Shuffle"]')
    await page.locator('//div[@id="entry_217825"]//div[@class="cart-icon"]').click()
    await page.locator('//div[@id="entry_217851"]').click()
    //await page.locator('.product-action').locator('.btn btn-cart cart-34').locator('.fas fa-shopping-cart').locator('//span[text()="Add to Cart"]').click()
    //await page.locator('//img[@class="lazy-load"]').first().click()
    //const modal = page.locator('button:has-text("Add to Cart")') .locator('//ancestor::div[contains(@class,"product-action")]');
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass5_screenshot.png' })

    //await page.locator('//div[@class="product-action"]//button//span[text()="Add to Cart"]').first().click()
});
