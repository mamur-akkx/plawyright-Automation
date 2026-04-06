import { test, expect } from "@playwright/test";
test("hideelement", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
);

  //login code
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();
  

  //sidebar mae PIM ko click karna 
  await page.getByText('PIM').click();
  
  //job title ke dropdown ko select krna
  await page.locator('div:nth-child(6) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();

  await page.waitForTimeout(3000);
  //automation testter ko select krna
  await page.getByText('Automaton Tester').click();
  
  




});
