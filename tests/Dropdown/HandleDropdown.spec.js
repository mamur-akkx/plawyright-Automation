import { test, expect } from "@playwright/test";

test('DropdownMenuHandling', async ({page}) =>{
    await page.goto("https://testautomationpractice.blogspot.com/");
/* 
       //these are multiple ways to select value from drpdown 
    // 1) es sy hum ne Canada ko select kardeya through label select option method.
    //await page.locator("//select[@id='country']").selectOption({label:'Canada'})

    // 2)select option from dropdown by given visible text directly like Canada
    //await page.locator("//select[@id='country']").selectOption('Canada');

    // 3) select option from dropdown through value like {value:'Canada'}
    //await page.locator("//select[@id='country']").selectOption({value:'canada'});

    // 4) select value from dropdown through index 
    //await page.locator("//select[@id='country']").selectOption({index:1});

    // 5) print all values from dropdown in console
    //const options = await page.locator('#country option').allTextContents();
    //console.log(options);

 */


//Assertion on dropdown menu

     //mae expect karraha ho ke 10 value hy dropdown mae 
    await expect(page.locator('#country option')).toHaveCount(10);

    //check present of specific value in dropdown like toContainText('Canada')
    const dropdown = page.locator("#country");
    await expect(dropdown).toContainText('Canada');

    


    await page.waitForTimeout(5000);
    
})