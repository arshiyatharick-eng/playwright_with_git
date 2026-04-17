const{expect}= require('@playwright/test');

exports.loginpage = class loginpage{

    constructor(page){
        this.page=page;
        this.email_address="#input-email";
        this.password="#input-password";
        this.button="//input[@type='submit']";
        this.logout="//a[text()=' Logout']";

    }

    async LaunchURL(url){
        await this.page.goto(url);

    }
    async filldetails(email,password){
        await this.page.locator(this.email_address).fill(email)
        await this.page.locator(this.password).fill(password);

    }
    async LoginButton(){
        await this.page.locator(this.button).click();
        await expect(this.page.locator(this.logout)).toBeVisible();
        await this.page.locator(this.logout).click();
    }
}