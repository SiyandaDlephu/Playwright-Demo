const{test,expect} =require('@playwright/test')

test("Verify google tittle",async({page})=>{

    await page.goto("https://www.google.com/")

    const url = await page.url()
    console.log("Title is " + url)

    await expect(page).toHaveTitle("Google")
})