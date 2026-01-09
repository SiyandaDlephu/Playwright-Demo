const{test,expect} = require('@playwright/test');


test("My first Test", async ({ page }) => {
    expect(12).toEqual(12)

})

test("My second Test", async ({ page }) => {
    expect("siyanda dlephu".includes("siya")).toBeTruthy()
})


