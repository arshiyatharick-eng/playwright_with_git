const{test,expect}=require('@playwright/test');
//const { loginpage } = require('../pages/login');
import { loginpage } from '../pages/login';
import testdata from "../tests/test-Data/testdata.json"
 

test("login ",async({page}) => {

    const loginpage_scenario= new loginpage(page);
    await loginpage_scenario.LaunchURL("https://ecommerce-playground.lambdatest.io/index.php?route=account/login");
    await page.waitForTimeout(2000);
    await loginpage_scenario.filldetails("aaa@yyy.com","Zaina#786");
    await page.waitForTimeout(2000);
    await loginpage_scenario.LoginButton();



});


test("login with test data",async({page}) => {

    const loginpage_scenario= new loginpage(page);
    await loginpage_scenario.LaunchURL(testdata.LaunchURL);
    await page.waitForTimeout(2000);
    await loginpage_scenario.filldetails(testdata.user1.email,testdata.user1.password);
    await page.waitForTimeout(2000);
    await loginpage_scenario.LoginButton();



});
   




