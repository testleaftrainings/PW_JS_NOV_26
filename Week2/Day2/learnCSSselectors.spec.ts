 import {test} from "@playwright/test"

//  test('learn css selectors',async ({page}) => {
    
//  await page.goto('https://leaftaps.com/opentaps/control/main')

//  await page.locator('input[id="username"]').fill(`democsr2`)

//  await page.locator('#password').fill('crmsfa')

//  await page.locator('.decorativeSubmit').click()


//  })


test('learn css locators',async ({page}) => {
    
await page.goto('https://leaftaps.com/opentaps/control/main')

//await page.locator('input').first().fill('democsr')
//await page.locator('input').nth(0).fill('democsr')
await page.locator('label+input').nth(0).fill('democsr')

await page.locator('p>label').nth(1).fill('crmsfa')
//await page.locator('p label').nth(1).fill('crmsfa')

await page.locator('p>input').nth(2).click()

/* nth method

First match= .first() or nth(0)
Second match= nth(1)
third match= nth(2)
.
.
last match= .last() or nth(n)*/


})