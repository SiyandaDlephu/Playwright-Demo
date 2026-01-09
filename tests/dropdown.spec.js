const {test, expect} =require("@playwright/test")

test("Testing Dropdown funciton",async({page})=>{

await page.goto("https://freelance-learn-automation.vercel.app/signup")

await page.locator("//select[@id='state']").selectOption({label:"Goa"})
await page.locator("//select[@id='state']").selectOption({value:"Bihar"})
await page.locator("//select[@id='state']").selectOption({index:1})

const values = await page.locator("#state").textContent()

console.log("All the option in the dropdown "+ values)

await expect(values.includes("Gujarat")).toBeTruthy()

let stateArray = await page.$("#state")
let arrayElements = await stateArray.$$("#option")
let breakcode = false;

for(let i = 0; i < arrayElements.length; i++){

    let element = arrayElements[i]
   // console.log("Array printing "+element + " ")

    if(element.includes("Chhattisgarh")){

        breakcode = true;
        break
    }
    await expect(breakcode).toBeTruthy()
}

await page.locator("#hobbies").selectOption('Playing','Swimming')

await page.waitForTimeout(2000)



})