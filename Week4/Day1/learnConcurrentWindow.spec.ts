import {test} from "@playwright/test"

test('concurrent approach of handling windows',async ({page,context}) => {

await page.goto('https://www.leafground.com/window.xhtml')

//register the listener

let [newPage]=await Promise.all([context.waitForEvent('page'),page.locator('(//button[@type="button"])[2]').click()])
   
//Array destructuring

//allpages (array of pages)=> mp->0,childpage1->1,childpage2->2
//allPages = [parentPage, childPage1, childPage2]

let allPages=newPage.context().pages()
// console.log(allPages);

//context()-> Gets the browser context to which the newly opened page belongs.
//pages()-> Returns an array containing all currently open pages in that context

//to find the number of pages
let pageCount=allPages.length
console.log(pageCount);//3

//switching between the pages, we can use for loop.

let web:any
let table:any

for(let i=0;i<pageCount;i++){

await page.waitForLoadState('domcontentloaded')

let pageTitle=await allPages[i].title()
console.log(pageTitle);

/* Window
Web Table
Dashboard */

if(pageTitle==="Web Table"){   //comparision

web=allPages[i]  //index of the title is assigned to variable as childpage reference

await web.locator('[placeholder="Search"]').fill('canada')

} else if(pageTitle==="Dashboard"){

table=allPages[i]

await table.locator('[id="email"]').fill("gauthami.vn@testleaf.com")
}

}



})