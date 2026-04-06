import{test,expect}from'@playwright/test'
test('drag and drop', async ({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/")

   const source=await page.locator("//*[@id='draggable']") //jaha sy hum ne drag krna ho
   const target=await page.locator("//*[@id='droppable']")//jaha pe hum ne drop karna ho

   await source.dragTo(target) //dragTo is a direct metod for drag and drop


})