import{test,expect} from'@playwright/test'

test('double click', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const doubleclick= await page.locator("//button[normalize-space()='Copy Text']")
    await doubleclick.dblclick() //dbclick is a method for a double click
    
    //validation of the text affter double click on the btn
    const inputfield=await page.locator('#field2');
    await expect(inputfield).toHaveValue('Hello World!')

    /* in the above line 10 we use toHavevalue not to haveText b/c 
      Normal elements → like <div>hello<div> text is inside → use toHaveText()
     Input fields → like <input type="text" value="Hello"> text is in value → use toHaveValue()
      */
})