import {test,expect} from "@playwright/test"

test('learn playwright selectors', async ({page}) => {


await page.goto('https://login.salesforce.com/')

//hard and retry assertion 

await expect(page.getByAltText('Salesforce Homepage')).toBeVisible()

//getByRole

//await page.getByRole('textbox',{name:'Email'}).fill('gauthami.vn@testleaf.com')

//getByPlaceholder
await page.getByPlaceholder('Enter your email address...').fill('gauthami.vn@testleaf.com')

await page.getByRole('button',{name:'Continue'}).click()

//getByLabel

await page.getByLabel('Password for gauthami.vn@testleaf.com').fill('Welcome@123')

//getByText

await page.getByText('Log In',{exact:true}).click()

await page.waitForTimeout(20000)
    
await page.context().storageState({path:'Data/sflogin.json'})


})