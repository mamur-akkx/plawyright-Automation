/* how to handle table:
 first we will print coulmn and rows below line 10 to 18.  then if we want to select any product trough checkbox simply  use filter method to filter the table rows and then select product by using his locators and text of the product below line 23 to 27.
 
 what if we want to select multiple product  we wil be  create a re usable function outside of the main test fom line 45 to 53 and then we call the function by passing the product name below line 33 to 36.
 URL of the video : https://www.youtube.com/watch?v=w7ZR_Q1npN4&list=PLUDwpEzHYYLsw33jpra65LIvX1nKWpp7-&index=21*/

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const table=page.locator('#productTable')
  
  //No of columns ko count krna hai
  const columns=table.locator('thead tr th')
  console.log('No of column is:', await columns.count())
  expect(await columns.count()).toBe(4)//ham expet karahy ke hy 5 column hogy

  //no of rows ko count krna hai
  const rows= table.locator('tbody tr')
  console.log('no of rows is :', await rows.count())
  expect(await rows.count()).toBe(5); //ham expet karahy ke hy 5 rows hogy


  /* //ab hum product ke checbox ko check karengy filter process ke  through like rows.filter method ke zaryaee select single product

  //Select single produt from the table by name of product
  const Productselect=rows.filter({
    has: page.locator('td'), //td ka mtlb hy rows mae jo data hy 
    hasText:'Laptop' //product 2(laptop) is a text in td(data)
  })
  await Productselect.locator('input').check() //input is locator of laptop product */


  //select multiple product from the tabe by using re usable ftn
  await SelectMultipleProduct(rows,page, 'Laptop')
  await SelectMultipleProduct(rows,page, 'Smartphone')
  await SelectMultipleProduct(rows,page, 'Tablet')



await page.waitForTimeout(4000)

});


//re usable function for select multiple product on the table
async function SelectMultipleProduct(rows,page,_name1)
  {
    const MultipleProduct=rows.filter({
    has: page.locator('td'), //td ka mtlb hy rows mae jo data hy 
    hasText: _name1 //product 2(laptop) is a text in td(data)
  })
  await MultipleProduct.locator('input').check()
  }