import {test} from "@playwright/test"

test('learn select dropdowns',async ({page}) => {

await page.goto('https://www.leafground.com/select.xhtml')

// await page.locator('//select[@class="ui-selectonemenu"]').selectOption({value:"IND_FINANCE"})  //select by value in leaftaps

await page.locator('//select[@class="ui-selectonemenu"]').selectOption({label:"Playwright"})

await page.waitForTimeout(2000)

//await page.locator('//select[@class="ui-selectonemenu"]').selectOption({index:3})
//or
await page.selectOption('//select[@class="ui-selectonemenu"]',{index:3})


//to print all the values of dropdown

let ddownlocatorref=page.locator('//select[@class="ui-selectonemenu"]/option')


//select[@class="ui-selectonemenu"]/option.nth(0)
//select[@class="ui-selectonemenu"]/option.nth(1)

//to find the count of dropdown values

let ddCount=await ddownlocatorref.count()
console.log(ddCount)//5

//use for loop for iteration

for(let i=0;i<ddCount;i++){

console.log(await ddownlocatorref.nth(i).innerText());

}
 
})


test('learn custom dropdowns',async ({page}) => {

await page.goto('https://www.leafground.com/select.xhtml')

//1st click action to select the dropdown

await page.locator('//label[text()="Select Country"]').click()

//2nd click action to select desired option from the dropdown

await page.locator('//li[@data-label="India"]').click()

await page.waitForTimeout(2000)


})