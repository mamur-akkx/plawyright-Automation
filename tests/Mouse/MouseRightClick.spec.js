import{test,expect} from '@playwright/test';

test('Mouse Right Click', async ({ page }) => {
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');
    const button = page.locator('.context-menu-one'); //using class selector
    await button.click({button: 'right'});// it will be right click on the btn(it also contain left click)


    await page.waitForTimeout(3000)
});