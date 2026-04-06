/* 
 beforeEach:
   ------------  Runs before each test in the file(har ek test(example test1,test2) sy pehly ye run hoga)

 afterEach:
   -----------  Runs after each test in the file(har ek test(example test1,test2) ke bad ye run hoga)

*/

//Test No 1 login -> homepage product validation -> logout
//Test No 2  login -> add product to cart -> logout

import{test,expect} from'@playwright/test'

let page;
test.beforeEach(async ({browser})=>{
page=await browser.newPage(); //apna ek page banana jo all test ko refer hoga
    //login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('error_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
})

//beforeEach
test.afterEach(async()=>{ //dont need to pass browser or page we already refer from beforeach
    //logout
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
})




//Test 1
test('Test1', async({})=>{
   
    //product item validation
    await expect(page.getByText('Sauce Labs Backpack')).toHaveText('Sauce Labs Backpack')
    
});

//Test 2
test('Test2', async({})=>{
    //login remove from here b/c we refer before each
    
    // add product item to cart
     await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
     await page.locator('[data-test="shopping-cart-link"]').click();
     await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    //logout code remove b/c we refer in before each
     

})