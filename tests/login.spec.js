const{test,expect} =require('@playwright/test')
const loginClass = require('../pages/logintry')

test("valid Login",async({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const loginpage = new loginClass(page)

    await loginpage.LoginToApplication("siya@gmail", "we333")


})