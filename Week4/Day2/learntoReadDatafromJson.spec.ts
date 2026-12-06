import {test} from "@playwright/test"

import data from "../../../Data/leafTaps.json"


// console.log(data.username)//democsr2
// console.log(data.password)//crmsfa

test.describe.serial('run in serial mode',async()=>{
    
for(let credentials of data){

test(`read data from JSON file ${credentials.TCID}`,async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

await page.locator('#username').fill(credentials.username)

await page.locator('#password').fill(credentials.password)

await page.locator('.decorativeSubmit').click()
    
})

}

})