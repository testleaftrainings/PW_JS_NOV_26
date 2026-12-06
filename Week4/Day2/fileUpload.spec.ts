///<reference types="node"/>
import {test,expect} from "@playwright/test"

import path from 'path'

test('file upload with <input type=file',async ({page}) => {

await page.goto('https://www.leafground.com/file.xhtml')


//direct upload

// await page.locator('(//input[@type="file"])[1]').setInputFiles('Data/TestLeaf Logo.png')

//with reference

let fileupload=page.locator('(//input[@type="file"])[1]')
await fileupload.setInputFiles('Data/TestLeaf Logo.png')

//exact match
await expect(page.locator('.ui-fileupload-filename')).toHaveText('TestLeaf Logo.png 12.5 KB')

//partial match
await expect(page.locator('.ui-fileupload-filename')).toContainText('TestLeaf Logo.png')

   
})


test.only('upload file using event listener',async ({page}) => {

await page.goto('https://the-internet.herokuapp.com/upload')  

//register the event listener and create promise

let fileupload= page.waitForEvent('filechooser')

//click action

await page.locator('[id="drag-drop-upload"]').click()

//resolve the promise and store the file chooser ref in a variable

let upload=await fileupload

//upload with relative path
//await upload.setFiles('Data/TestLeaf Logo.png')

//absolute path
await upload.setFiles(path.join(__dirname,'../../../Data/TestLeaf Logo.png'))
 
await expect (page.locator('(//div[@class="dz-filename"])[1]/span')).toHaveText('TestLeaf Logo.png')
})