import{test,expect} from'@playwright/test'

//Test No 1 login -> homepage product validation -> logout
//login
test('login1', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('error_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    //product item validation
    await expect(page.getByText('Sauce Labs Backpack')).toHaveText('Sauce Labs Backpack')

    //logout
     await page.getByRole('button', { name: 'Open Menu' }).click();
     await page.locator('[data-test="logout-sidebar-link"]').click();
});


//Test No 2  login -> add product to cart -> logout
test.only('login2', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('error_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // add product item to cart
     await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
     await page.locator('[data-test="shopping-cart-link"]').click();
     await page.locator('[data-test="remove-sauce-labs-backpack"]').click();


    //logout
     await page.getByRole('button', { name: 'Open Menu' }).click();
     await page.locator('[data-test="logout-sidebar-link"]').click();

})