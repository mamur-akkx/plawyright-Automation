import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('listitem').filter({ hasText: 'John SkilesBhave' }).locator('i').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});

//  npx playwright codegen -o tests/codegentest.spec.js       agar direct file be banana ho awr os mae code genearte hoga directly

// npx playwright codegen --target javascript       direct agar language ko target karna hy like typescript, python waghera.

// --browser for browser selection kaliye

//  --device  "iphone11"   es sy hum direct device ko direct krskty hy

// --viewport-size  "1780, 600"    es  sy hum size ko target karty hy