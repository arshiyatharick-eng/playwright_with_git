const{expect}= require('@playwright/test')
import RegistrationTestData from "../tests/test-Data/RegistrationTestData.json"

exports.registration= class registration{
    constructor(page){
        this.page=page;
        this.firstname='#input-firstname';
        this.lastname='//input[@id="input-lastname"]';
        this.email='#input-email';
        this.telephone='//input[@id="input-telephone"]';
        this.password="//div[@class='col-sm-10']/input[@id='input-password']";
        this.confirm_password='#input-confirm';
        this.radiobutton='//label[@for="input-newsletter-yes"]';
        this.terms='//label[@for="input-agree"]';
        this.submitbutton='//input[@type="submit"]';


    }

    async LaunchURL(){
        await this.page.goto(RegistrationTestData.launchURL);
    
    }
    async formfilling(){
        await this.page.locator(this.firstname).fill(RegistrationTestData.user1.firstName);
        await this.page.locator(this.lastname).fill(RegistrationTestData.user1.lastName);
        await this.page.locator(this.email).fill(RegistrationTestData.user1.email);
        await expect(await this.page.locator(this.email)).toHaveValue("abc@test.com");
        await this.page.locator(this.telephone).fill(RegistrationTestData.user1.telephone);
        await this.page.locator(this.password).fill(RegistrationTestData.user1.password);
        await this.page.locator(this.confirm_password).fill(RegistrationTestData.user1.confirmPassword);
        await expect(await this.page.locator(this.confirm_password)).toHaveValue("Zain#786");
        await this.page.locator(this.radiobutton).click();
       // await this.page.waitforTimeout(2000);
    }
    
    async Submitform(){
        await this.page.locator(this.terms).click();
        await this.page.locator(this.submitbutton).click();
       // await this.page.waitforTimeout(2000);

    }
};