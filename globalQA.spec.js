const { test, expect } = require('@playwright/test')
const { PlaywrightBlocker } = require('@cliqz/adblocker-playwright')


test('login page First Step', async ({ page }) => {
    await page.goto('https://www.globalsqa.com/demo-site/');
    await page.waitForTimeout(1000)
    PlaywrightBlocker.fromPrebuiltAdsAndTracking(fetch)
        .then((blocker) => blocker.enableBlockingInPage(page));
    try {
        await expect(page.locator('//li[text()="First Step"]')).toHaveText('First Step');
        await page.screenshot({ path: 'pass_screenshot.png' })
    }
    catch (error) {
        await page.screenshot({ path: 'failure_screenshot.png' });
        throw error;  // Rethrow the error to ensure the test fails
    }
    const blockedResources = [
        '#google_vignette'
    ];
    await page.route('**/*', (route) => {
        const url = route.request().url();
        if (blockedResources.some(resource => url.includes(resource))) {
            return route.abort();
        }
        route.continue();
    });

    await page.goto('https://www.globalsqa.com/demo-site/#google_vignette');
    await page.screenshot({ path: 'no-ads.png' });

    await page.locator('//a[text()="Tabs"]').click();
    await expect(page.locator('//div[@class="page_heading"]')).toHaveText("Accordion And Tabs");
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass1_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass2_screenshot.png' })
    await page.locator('//a[text()="Slider"]').click();
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass3_screenshot.png' })
    await page.goBack();
    await page.locator('//a[text()="ToolTip"]').click();
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass4_screenshot.png' })

    await page.goBack();
    const blockedResources1 = [
        '#google_vignette'
    ];
    await page.route('**/*', (route) => {
        const url = route.request().url();
        if (blockedResources.some(resource => url.includes(resource))) {
            return route.abort();
        }
        route.continue();
    });
    await page.waitForTimeout(2000)
    await page.locator('//a[text()="AlertBox"]').click();
    await page.screenshot({ path: 'pass5_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(2000)
    await page.locator('//a[text()="DialogBox"]').click();
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass6_screenshot.png' })
    await page.waitForTimeout(1000)
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.evaluate(() => window.scrollTo(0, 1000));
    //await page.locator('//a[text()="ProgressBar"]').click();
    //await page.screenshot({ path: 'pass7_screenshot.png' })
    //await page.goBack();
    //await page.waitForTimeout(1000)



});
test('login page Second Step', async ({ page }) => {
    PlaywrightBlocker.fromPrebuiltAdsAndTracking(fetch)
        .then((blocker) => blocker.enableBlockingInPage(page));
    await page.goto('https://www.globalsqa.com/demo-site/');
    await page.waitForTimeout(1000)
    try {
        await expect(page.locator('//li[text()="Second Step"]')).toHaveText('Second Step');
        await page.screenshot({ path: 'pass8_screenshot.png' })
    }
    catch (error) {
        await page.screenshot({ path: 'failure_screenshot.png' });
        throw error;  // Rethrow the error to ensure the test fails
    }
    await page.locator('//a[text()="Frames"]').click();
    await expect(page.locator('//div[@class="page_heading"]')).toHaveText("Frames And Windows");
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass9_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass10_screenshot.png' })
    await page.locator('//a[text()="Windows"]').click();
    await page.screenshot({ path: 'pass11_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.locator('//a[text()="Accordion"]').click();
    await page.screenshot({ path: 'pass12_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.locator('//a[text()="DropDown"]').click();
    await page.screenshot({ path: 'pass13_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.locator('//a[text()="AutoComplete"]').click();
    await page.screenshot({ path: 'pass14_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.locator('//a[text()="SelectElements"]').click();
    await page.screenshot({ path: 'pass15_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)

});

test.only('login page Third Step', async ({ page }) => {
    PlaywrightBlocker.fromPrebuiltAdsAndTracking(fetch)
        .then((blocker) => blocker.enableBlockingInPage(page));
    await page.goto('https://www.globalsqa.com/demo-site/');
    await page.waitForTimeout(1000)
    const blockedResources2 = [
        '#google_vignette'
    ];
    await page.route('**/*', (route) => {
        const url = route.request().url();
        if (blockedResources2.some(resource => url.includes(resource))) {
            return route.abort();
        }
        route.continue();
    });
    try {
        await expect(page.locator('//li[text()="Third Step"]')).toHaveText('Third Step');
        const blockedResources4 = [
            '#google_vignette'
        ];
        await page.route('**/*', (route) => {
            const url = route.request().url();
            if (blockedResources4.some(resource => url.includes(resource))) {
                return route.abort();
            }
            route.continue();
        });
        await page.screenshot({ path: 'pass16_screenshot.png' })
    }
    catch (error) {
        await page.screenshot({ path: 'failure_screenshot.png' });
        throw error;  // Rethrow the error to ensure the test fails
    }
    await page.locator('//a[text()="Sorting"]').click();
    const blockedResources3 = [
        '#google_vignette'
    ];
    await page.route('**/*', (route) => {
        const url = route.request().url();
        if (blockedResources3.some(resource => url.includes(resource))) {
            return route.abort();
        }
        route.continue();
    });
    await expect(page.locator('//div[@class="page_heading"]')).toHaveText("Sortable");
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass17_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.screenshot({ path: 'pass10_screenshot.png' })
    await page.locator('//a[text()="Spinner"]').click();
    await page.screenshot({ path: 'pass18_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(2000)
    await page.locator('//a[text()="Toolbar"]').click();
    await page.screenshot({ path: 'pass19_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.locator('//a[text()="DatePicker"]').click();
    await page.screenshot({ path: 'pass20_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.locator('//a[text()="DragAndDrop"]').click();
    await page.screenshot({ path: 'pass21_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.locator('//a[text()="DraggableBox"]').click();
    await page.screenshot({ path: 'pass22_screenshot.png' })
    await page.goBack();
    await page.waitForTimeout(1000)

});