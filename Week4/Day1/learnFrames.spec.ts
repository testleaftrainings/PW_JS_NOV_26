import {test} from "@playwright/test"

test('learn frames',async ({page}) => {

await page.goto('https://www.leafground.com/frame.xhtml')

//frames()-> returning the array of frames present in the page
let allFrames=page.frames()

//number of frames-> using length
let fcount=allFrames.length
console.log(fcount)//5

//frame index starts from 0->Main Page(frame 1)->index 1->frame 2->index 2->frame 3...

//print all the frame title, use for loop

for (let index = 0; index < fcount; index++) {
    let frameTitle =(await allFrames[index].title())
    console.log(`${frameTitle}`)
    let frameUrl=allFrames[index].url()
    console.log(`${frameUrl}`)
      
}

/* https://www.leafground.com/frame.xhtml

https://www.leafground.com/default.xhtml

https://www.leafground.com/nested.xhtml

https://www.leafground.com/page.xhtml

https://www.leafground.com/framebutton.xhtml */


//approach 1: handle the frame with index

//single frame

// let frame1=allFrames[1]  //index 1 is the second frame but not the main page
// await frame1.locator('#Click').click()

//nested frame-> click the button present inside f4 that is present inside frame 3
// let frame4=allFrames[4]
// await frame4.locator('#Click').click()

//approach 2: handle the frame using frameLocator()

//handle the frame-> find the locator for button-> click()
//single frame
// await page.frameLocator('//iframe[@src="default.xhtml"]').locator('#Click').click()

//nested frame
// await page.frameLocator('[src="page.xhtml"]').frameLocator('#frame2').locator('#Click').click()

//approach 3: handle the frame using frame Objects

//single frame
//direct clicking.
// await page.frame({url:"https://www.leafground.com/default.xhtml"})?.locator('#Click').click()

//with frame ref
 let frameRef=page.frame({url:"https://www.leafground.com/default.xhtml"})
 await frameRef?.locator('#Click').click()


//nested frame
let nestedframeref=page.frame({name:"frame2"})
await nestedframeref?.locator('#Click').click()
  
})