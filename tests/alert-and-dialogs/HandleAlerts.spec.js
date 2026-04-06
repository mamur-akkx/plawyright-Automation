/* Playwright handles dialogs (alerts, confirms, prompts) asynchronously by default. Unlike older tools (like Selenium) where the test script pauses and waits for you to "switch" to the alert, Playwright requires you to set up a listener before the alert actually appears and this is called Enabling dialog window handler */

/* here is a 3 different  dialog 1) simple alert , 2)confirm and the last one is prompt.  */



import{test,expect} from'@playwright/test'

//simple
 test.skip('Simple Alert', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    

    //Enabling dialog window handler
    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toContain('alert') //konsa alert hy
        expect(dialog.message()).toContain('I am an alert box!')//konsa msg hy es mae
        await dialog.accept(); //it accept the alert

    });
    await page.click('#alertBtn');
}) 


//confirm alert
test.skip('Confirmation Alert', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    
    //Enabling dialog window handler
    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toContain('confirm') //konsa alert hy
        expect(dialog.message()).toContain('Press a button!')//konsa msg hy es mae
        await dialog.accept(); //it accept the alert by ok button
        //await dialog.dismiss(); //it dismiss the alert by cancel button

    });
    await page.click('#confirmBtn');
    await expect(page.locator('#demo')).toHaveText('You pressed OK!') //some validation after pressing the ok button in dialog
        
})

//promt alert
test.only(' Promt Alert', async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    
    //Enabling dialog window handler
    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toContain('prompt') //konsa alert hy
        expect(dialog.message()).toContain('Please enter your name:')//konsa msg hy es mae
        expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('akkx'); //it accept the alert by ok button. Hum textbox mae apna value bhe pass karsakty hy. like akkx
        //await dialog.dismiss(); //it dismiss the alert by cancel button

    });
    await page.click('#promptBtn');
    await expect(page.locator('#demo')).toHaveText('Hello akkx! How are you today?') //some validation after pressing the ok button in dialog
        
})