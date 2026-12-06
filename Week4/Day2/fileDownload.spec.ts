import {test,expect} from "@playwright/test"

test('file download using event listener',async ({page}) => {

await page.goto('https://www.leafground.com/file.xhtml')

//register the EL and create promise

let filedownload=page.waitForEvent('download')

//click action

await page.locator('//span[text()="Download"]').click()

//resolve the promise and capture the download reference

let dload=await filedownload

//save the downloaded file

await dload.saveAs(`Data/${dload.suggestedFilename()}`)

//non-retry assertion
expect(dload.suggestedFilename()).toBe('TestLeaf Logo.png')

//download was truthy
expect(dload.suggestedFilename()).toBeTruthy()
    
})