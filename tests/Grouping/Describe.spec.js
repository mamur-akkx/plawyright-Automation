import { test,expect} from '@playwright/test';


/* why we dont include async, and page into describe block b/c :
test.describe() is only used for grouping tests and does not execute test steps, so async operations and fixtures like page are not available inside it. */


// Group 1
test.describe('Group 1',() => {

  test('Test 1', async ({page}) => {
    console.log('test1');
  });

  test('Test 2', async ({page}) => {
    console.log('test2');
  });

});

// Group 2
test.describe('Group 2', () => {

  test('Test 3', async ({ page }) => {
    console.log('test3');
  });

  test('Test 4', async ({ page }) => {
    console.log('test4');
  });

});