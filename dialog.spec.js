

const targetRow = page.getByRole('row',{name:"twitter@outlook.com"})
await targetRow.locator('.nb-edit').click()
await page.locator('input-editor').getByPlaceholder('Age').clear()
await page.locator('input-editor').getByPlaceholder('Age').fill('35')
await page.locator('nb-checkmark').click()
 
// 2 get the row by value in specified column
 
await page.locator('.ng2-smart-pagination-nav').getByText('2').click()
const targetRowById = page.getByRole('row',{name:"12"}).filter({has :page.locator('td').nth(1).getByText('12')})
await targetRowById.locator('.nb-edit').click()
await page.locator('input-editor').getByPlaceholder('E-mail').clear()
await page.locator('input-editor').getByPlaceholder('E-mail').fill('test@test.com')
await page.locator('nb-checkmark').click()
await expect(targetRowById.locator('td').nth(1)).toHaveText('test@test.com')


//3rd test case
const ages = ["20","30","40","200","50","60","43"]
 
for(let age of ages)
{
  await page.locator('input-filter').getByPlaceholder('Age').clear()
  await page.locator('input-filter').getByPlaceholder('Age').fill(age)
  await page.waitForTimeout(500)
 
  const ageRows = page.locator('tbody tr')
      for(let row of await ageRows.all())
        {
          const cellValue = await row.locator('td').last().textContent()
 
          if (age =="200")
          {
            expect(await page.getByRole('table').textContent()).toContain('No data found')
          }
          else
          {
            expect(cellValue).toEqual(age)  
          }
 
        }}
});
//task 1 -> change value for barbara@yandex.ru -> age - 18
 
//task 2 -> change email for index number 5 on page 2 -> test@test.com
 