class LoginPage
{
    constructor(page)
    {
        this.page = page
        this.username = "//input[@id='email1']"
        this.password = "//input[@id='password1']"
        this.loginbutton = "button[type='submit']"
    }

    async LoginToApplication(user,password)
    {
        await this.page.fill(this.username,user)
        await this.page.fill(this.password,password)
        await this.page.click(this.loginbutton)
    }
}

module.exports = LoginPage