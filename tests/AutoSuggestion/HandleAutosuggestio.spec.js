import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://www.redbus.in/");

  //ye line div ko filter karega and os div ko pick karega jo startfromend ^From$   and nth(1) is index
  await page.locator("div").filter({ hasText: /^From$/ }).nth(1).click();
  await page.getByRole("textbox", { name: "From" }).fill("delhi");

  //autosuggestion mae direct by text sy select kiya hy
  await page.getByText('ISBT Kashmiri Gate, Delhi').click();


  //Assertion on autosuggestion
  // Define the locator using the 'option' role
  //const suggestions = page.getByRole("option");
  //  Apply the count assertion
  //await expect(suggestions).toHaveCount(20);
  //await expect(suggestions).not.toHaveCount(0)

  await page.waitForTimeout(3000);
});
