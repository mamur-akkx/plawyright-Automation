/*
Assertion: like check validation expected =actual
----------
1) expect(page).toHaveURL()   Page has URL
2) expect(page).toHaveTitle()   Page has title
3) expect(locator).toBeVisible()  Element is visible
4) expect(locator).toBeEnabled()  Control is enabled
5) expect(locator).toBeChecked()  Radio/Checkbox is checked
6) expect(locator).toHaveAttribute() Element has attribute
7) expect(locator).toHaveText()  Element matches text
8) expect(locator).toContainText()  Element contains text
9) expect(locator).toHaveValue(value) Input has a value
10) expect(locator).toHaveCount()  List of elements has given length 
*/

import { test, expect } from "@playwright/test";

test("assertion", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

    //url validation.
  await expect(page).toHaveURL(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  //page have title
  await expect(page).toHaveTitle("OrangeHRM");
 


    //element visibilty validation
  await expect(
    page.locator(
      "#app > div.orangehrm-login-layout > div > div.orangehrm-login-container > div > div.orangehrm-login-branding > img",
    ),
  ).toBeVisible(); 


    //ennabled ye check krta hy ke ye element enabled hy ya disble like click sy kam chalega ye nhi for example link or button or textfield  clickable hy ya nhi etc
   await expect( page.locator('#app > div.orangehrm-login-layout > div > div.orangehrm-login-container > div > div.orangehrm-login-slot > div.orangehrm-login-form > form > div.oxd-form-actions.orangehrm-login-action > button')).toBeEnabled(); 


  //tobeDisabled ye check krta hy like ye element disable hoga .

  /*   // tobecheked
   const check=await page.locator('.custom-control-label') //ye nopcommerce wla hy
   await check.click()
   await expect (check).toBeChecked(); */


  //tohaveAttribute
  const attribute = page.locator(
    ".oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button",
  );

  await expect(attribute).toHaveAttribute("type", "submit");



  //toHaveText
  await expect(page.locator(".orangehrm-login-title")).toHaveText("Login");



  //toContainText
  await expect(page.locator(".orangehrm-login-form")).toContainText("Username");



  //toHavevalue
  const username = page.locator('input[name="username"]');
  await username.fill("Admin");
  await expect(username).toHaveValue("Admin");

  //toHaveCount
  await expect(
  page.locator('input.oxd-input')
).toHaveCount(2);
});
