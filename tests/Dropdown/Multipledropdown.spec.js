import { test, expect } from "@playwright/test";
test("multiple-dropdown", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  //select  two option from dropdown mtlb dropdown sy multiple value selet krna
   await page.locator('#colors').selectOption(['Red','Blue'])


  /* ASSERTION */
  //we expect that ke 7 values(option) hy
   await expect(page.locator('#colors option')).toHaveCount(7)

   //print option from dropdown in console  $$ ka mtlb hy ke ye array retur kta hy
   const option= await page.$$('#colors option')
   console.log("Number of options:", option.length)
   await expect(option.length).toHaveCount(7)//another way

  //check presence of value in dropdown
  const color= await page.locator('#colors').textContent()
   expect(color.includes('Red')).toBeTruthy() // tobetruthy mtlb hy ke ye value present hy red


  await page.waitForTimeout(3000);
});
