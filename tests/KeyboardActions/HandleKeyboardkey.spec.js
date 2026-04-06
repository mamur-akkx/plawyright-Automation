import{test,expect} from '@playwright/test';

test('keyboardkeys', async({page})=>{
  await page.goto('https://gotranscript.com/text-compare')
  await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill('automation')

  //select all krna hy text(automation) ko ctrl+A
  await page.keyboard.press('Control+A');
  
  //Copy all text from the textfield Control+c
  await page.keyboard.press('Control+C');

  //Using TAB and jump to the next text field
  await page.keyboard.down('Tab')//pressing
  await page.keyboard.up('Tab')//releasing 

  //copy text ko paste karna Control+V
  await page.keyboard.press('Control+V');

  

  await page.waitForTimeout(5000)





})