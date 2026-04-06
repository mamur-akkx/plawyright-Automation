import{test,expect}from"@playwright/test"

test('uploadsinglefiles', async({page})=>{
    await page.goto("url of the web")
    await page.locator("locator of uploadfiles button").click();
    await page.locator("locators of upload file").setInputFiles('location of the upload file in project flder')// if we want to uplaod multiples files setInputFiles(['file1','file2']). if we wwant to remove file simply pass empty array like setInputFiles([])

    
})