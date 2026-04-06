import{test,expect} from'@playwright/test'

test('Datepicker', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    //await page.fill('#datepicker','02/04/2026');
    
    //first we will create variable 
    const Year="2026"
    const Month= "March"
    const Date="2"
    await page.click('#datepicker')

    while(true)
    {
       const currentYear=await page.locator('.ui-datepicker-year').textContent()
       const currentMonth=await page.locator("//span[@class='ui-datepicker-month']").textContent()
       

        if(currentYear==Year && currentMonth== Month)
        {
            break;
        }
        await page.getByTitle('Next').click()
    }
    
    //array mae date ko show karna 
    const dates=await page.$$("//a[@class='ui-state-default']")

    //DateSelection using loop
    for(const dt of dates){

        if(await dt.textContent()==Date)
        {
            await dt.click()
            break
        }
    }



    await page.waitForTimeout(3000)

})