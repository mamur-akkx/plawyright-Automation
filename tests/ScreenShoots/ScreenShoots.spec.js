import{test,expect} from'@playwright/test'
test('sreenshots', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    // home page pic
    await page.screenshot({ path: 'tests/SSfiles/' +Date.now()+ 'homepage.png' });


    //full page pic
    await page.screenshot({ path: 'tests/SSfiles/' +Date.now()+ 'Fullpage.png',fullPage:true });

   //single component
   await page.locator("//h2[normalize-space()='Form']").screenshot({ path: 'tests/SSfiles/' +Date.now()+ 'singlepagecomponent.png' });



})