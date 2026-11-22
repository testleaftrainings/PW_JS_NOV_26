/* browser- actual browser instance (edge,chrome and firefox)
   context -isolated incognito session
   page- tab inside this context */

import { chromium, test,webkit } from "playwright/test";

test('launch browser',async() => {
    
 let browser =await webkit.launch({headless:false})
 let context= await browser.newContext()
 let page= await context.newPage()

 await page.goto('https://www.amazon.in/')
 await page.waitForTimeout(3000)

 })

 test.only('launch browser using page fixture',async({page}) => {

//page fixture: A Page Fixture is a built-in Playwright Test feature that provides a ready-to-use Page object to your test.

//  let browser =await webkit.launch({headless:false})
//  let context= await browser.newContext()
//  let page= await context.newPage()

 await page.goto('https://www.google.com/')
 await page.waitForTimeout(3000)

 })