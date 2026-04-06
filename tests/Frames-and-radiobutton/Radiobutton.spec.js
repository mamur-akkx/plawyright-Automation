const {test, expect} = require('@playwright/test');

test('handleRadioButtons', async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Select the radio button
    await page.locator('#male').check(); //check is used for radio button and checkbox

    // hum ne jo radio button select kiya esko dekhna hy ke howa hy ya nhi 
    await expect(page.locator('#male')).toBeChecked(); 

    // agar checkedd howa hu to true hoga mtlb pass hoga test
    const isMaleChecked = await page.locator('#male').isChecked();
    expect(isMaleChecked).toBeTruthy();

    //  Checking the female button (negative assertion)
    await expect(page.locator('#female')).not.toBeChecked();//mtlb ye checked nhi hoga
});