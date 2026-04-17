const{test,expect}=require('@playwright/test');
const { registration } = require('../pages/registration');

test("registration",async({page})=>{

    const registrationpage= new registration(page);
    await registrationpage.LaunchURL();
    await page.waitForTimeout(2000);
    await registrationpage.formfilling();
    await page.waitForTimeout(2000);
    await registrationpage.Submitform();

});
