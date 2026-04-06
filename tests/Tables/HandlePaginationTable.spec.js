import{test,expect} from '@playwright/test';
test('Pagination', async ({page})=>{

 await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('link', { name: '2', exact: true }).click();
  await page.getByRole('link', { name: '3', exact: true }).click();
  await page.getByRole('link', { name: '4', exact: true }).click();
  await page.locator('tr:nth-child(2) > td:nth-child(4) > input').check();
  await page.locator('tr:nth-child(3) > td:nth-child(4) > input').check();


    await page.waitForTimeout(3000)
    
})