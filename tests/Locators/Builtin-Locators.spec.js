import { test, expect } from '@playwright/test';
test('builtinLocators', async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const logo = await page.getByAltText('company-branding') //getByAltText is locator
    await expect (logo).toBeVisible(); //toBevisible is assertion
    
    //getbyplaceholder is a builtinLocators used to fill by using placeholder
     await page.getByPlaceholder('Username').fill('Admin')
     await page.getByPlaceholder('Password').fill('admin123')
     
     //getByRole is another locator use for butttons and link specailly role type element.
     await page.getByRole('button', {type: 'submit'}).click()

     //getByText  text to used krta hai like element text ko.
     await expect(page.getByText('upgrade')).toBeVisible(); //upgrade is the text.

     

});
