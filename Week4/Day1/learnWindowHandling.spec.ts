import {test} from "@playwright/test"

test('sequential way of handling windows',async ({page,context}) => {

await page.goto('https://www.amazon.in/')

//locator ref for search box
let searchBox=page.locator('[id="twotabsearchtextbox"]')

await searchBox.fill('iphone 18 pro')

await searchBox.press('Enter')

//register the event listener and create promise

let parentWin=context.waitForEvent('page')

//click action to trigger the new page

await page.locator('(//span[text()="iPhone 18 Pro Max (512 GB) - Glacier"])[1]').click()

//resolve the Event listener promise and capture the new page reference

let childWin=await parentWin

await childWin.waitForLoadState('domcontentloaded')

//childPage title
let childPageTitle=await childWin.title()
console.log(childPageTitle);

//print the price of the iphone from childPage
let price=await childWin.locator('//span[text()="1,98,900"]').nth(4).innerText()
console.log(price);

//main page title
let pageTitle=await page.title()
console.log(pageTitle)


//bringToFront()=> brings the page to the front

await page.bringToFront()
await page.locator('//a[text()=" Electronics "]').click()

  
})