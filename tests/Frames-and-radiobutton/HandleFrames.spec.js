/* 
Frames or iframe is webpage inside another webpage.
In Playwright, frames represent embedded web pages inside a main page. We use frames to identify and interact with elements inside iframes, because elements within a frame cannot be accessed directly from the main page. Playwright provides page.frames()'Approuch 1: mtlb hum frame ko agar access karna ho tu by name bhe karsakty hy and frame url ko through be karsakty hy' & frameLocator()'Approch no2: frame locator ke through'to handle iframe interactions. 
*/

import{test,expect} from'@playwright/test'

test.skip('frame/iframe', async ({page}) =>{
    await page.goto('https://ui.vision/demo/webtest/frames/')
    
    // Get total frame how many frame will be there 
    const totalFrames= await page.frames();
    console.log("total no of frames is:", totalFrames.length) 

    //Get frame from NAme or url
    //const name= await page.frames('name of the frame') //if name of frame is present use it
   
    //by using url of the frame 
    const url = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await url.fill("[name='mytext1']",'frame1');

    await page.waitForTimeout(3000)

})

test.only('innerframe', async ({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')

    //intreaction to frame through url of the frame
    const frame3=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
    //frame3.locator("//input[@name='mytext3']").fill('frame3')

    //child method ko use karengy innerframe ke sath interaction kaliye
    const innerframe= frame3.childFrames() //frame3.chilframes() ka mtlb hy ke frame3 mae sy child(inner) frame ko access karna hy
    await innerframe[0].locator("//div[@id='i6']//div[@class='AB7Lab Id5V1']").check();

    await page.waitForTimeout(5000)
})
