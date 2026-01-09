const {test, expect}=require("@playwright/test")
const { TIMEOUT } = require("node:dns")

test("Test Valid Login", async function({page}){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").type("Admin", {delay:200})
    await page.getByPlaceholder("Password").fill("admin123d",{delay:200})

    await page.locator("button[type='submit']").click()

    const errorMessage = await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent()

    console.log("User is not able to log because "+ errorMessage)

    expect(errorMessage.includes("Invalid")).toBeTruthy
    expect(errorMessage==="Invalid credential").toBeTruthy

})

