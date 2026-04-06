import{test,expect}from"@playwright/test"
test('Mouse-Hover', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator('.dropbtn').click()
    await page.locator("//*[@id='HTML3']/div[1]/div/div/a[1]").hover()

    await page.waitForTimeout(4000)
})