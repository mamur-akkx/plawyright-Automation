const {test,expect} = require('@playwright/test')

test('handleInputBoxes', async ({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/")


    //assertion on inputbox
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#name')).toBeEmpty();
    await expect(page.locator('#name')).toBeEditable();
    await expect(page.locator('#name')).toBeEnabled();
    await page.locator('#name').fill ('mamoor')

    await page.waitForTimeout(5000)
})