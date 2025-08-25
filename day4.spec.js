const { test, expect } = require('@playwright/test');

test('tool tips', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Modal & Overlays').click();
    await page.getByTitle('Tooltip').click();
    const optionList = page.locator('nb-option-list')
    //await expect(optionList).toHaveText(["Light", "Dark", "Cosmic", " Corporate"])
    //await optionList.filter({ hasText: "Corporate" }).click()
    //const header = page.locator('nb-layout-header')
    //await expect(header).toHaveCSS('background-color', 'rgb(255,255,255)')
    /*const colors = {
        "Light": "rgb(255,255,255)",
        "Dark": "rgb(34,43,69)",
        "Cosmic": "rgb(50,50,89)",
        "Corporate": "rgb(255,255,255)"
    }*/
    const toolTipCard = page.locator('nb-card', { hasText: "Tooltip Placements" });
    await toolTipCard.getByRole('button', { name: "Top" }).hover();
    const tooltipplace = await expect(toolTipCard.getByRole('button', { name: "Top" })).toHaveAttribute('ng-reflect-position', 'top')

});

test.only('Coloured tool tips', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Modal & Overlays').click();
    await page.getByTitle('Tooltip').click();
    //const toolTipName = await page.locator('nb-card', { hastext: "Colored Tooltips" });
    const header = await page.locator("//nb-card-header[text()='Colored Tooltips']");
    const btn = await page.getByRole('button', { name: "Success" });
    await btn.hover();
    // const toolTip = await page.getByRole('button', { name: "Success" });
    //await toolTip.toHaveAttribute('nbtooltipstatus', 'success');
    //await expect(toolTipName.getByRole('button', { name: "Success" })).toHaveAttribute('nbtooltipstatus', 'success');
    const toolTipColor = page.getByRole('button', { name: "Success" });
    await expect(toolTipColor).toHaveCSS('background-color', "edf1f7");


    // Get the background color of the tooltip
    //const backgroundColor = await toolTipColor.evaluate(btn => {
    // For pseudo-elements, you might need a different approach or to target the parent element
    // and infer the tooltip's style if it's not a distinct DOM element.
    // Assuming the tooltip is a visible DOM element for this example:
    //const computedStyle = window.getComputedStyle(btn, '::after'); // For pseudo-elements
    //return computedStyle.getPropertyValue('background-color');
    //console.log(`Tooltip background color: ${backgroundColor}`);
});

test('dialog box', async ({ page }) => {
    await page.goto('http://localhost:4200/');
    await page.getByTitle('Tables & Data').click()
    await page.getByTitle('Smart Table').click()

    page.on('dialog', dialog => {
        expect(dialog.message()).toEqual('Are you sure you want to delete?')
        dialog.accept()
        //dialog.dismiss()
    })

    await page.getByRole('table').locator('tr', { hasText: "mdo@gmail.com" }).locator('.nb-trash').click()
    await expect(page.locator('table tr').first()).not.toHaveText('"mdo@gmail.com"')

})

