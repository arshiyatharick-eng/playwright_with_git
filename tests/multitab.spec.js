const {test,expect, chromium}= require('@playwright/test');
const { multitab } = require('../pages/multitab');
import multitabdata from "../tests/test-Data/multitabdata.json"

test("multitab",async({page,context})=>{
    const multitab_page=new multitab(page);
    await multitab_page.launchUrl(multitabdata.launchUrl);
    await page.waitForTimeout(2000);
    const pages = [];
    context.on('page', p => pages.push(p));
    await multitab_page.separatewindowsbuttonfunction();
    await page.waitForTimeout(3000);
    const allPages = context.pages();
    const seleniumPage = allPages.find(p =>
    p.url().includes('selenium')
    );
    await seleniumPage.bringToFront();
    const downloadBtn = seleniumPage.locator('a', { hasText: 'Download' });
    await expect(downloadBtn).toBeVisible();
    await downloadBtn.click();
    await page.waitForTimeout(2000);


});

test.only("multiwindows handling via playwright",async({page})=>{
    await page.goto("https://demo.automationtesting.in/Windows.html");
        //this.separatewindows='//a[text()="Open Seperate Multiple Windows"]';
    await page.click("//a[text()='Open Seperate Multiple Windows']");
    //no of pages before click
    let pages= await page.context().pages();
    console.log("no of pages before click: " + pages.length);
    //1.wait for popup-event(multiple windows) // Start waiting for popup before clicking. Note no await.
    //2.click the button which produce multiple windows
    //3.wait till the page loads
    await Promise.all([
        page.waitForEvent("popup"),
        page.click("//button[@onclick='multiwindow()']"),
        page.waitForLoadState('domcontentloaded')
    ]);
    //purposely introduced waits
    await page.waitForTimeout(1000);
    pages= await page.context().pages();
    console.log("no of pages after click: " + pages.length);
    //handling pages
    for(let page of pages){
        let title = await page.title();
        let url=await page.url();
        console.log(title +":" +url);
        if(title.includes("Index")){
            await page.bringToFront();
            await page.locator("input#email").fill("abc@yyy.com");
            await page.click("img#enterimg");
            await page.waitForTimeout(2000);
            await page.screenshot({path:"./test-results/multiplewindow/index.png",fullPage:true});
            await page.waitForTimeout(2000);
        }
    }


});