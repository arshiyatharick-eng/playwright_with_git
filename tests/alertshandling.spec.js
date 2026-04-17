import { test, expect } from '@playwright/test';


test("handling_simple_alerts",async({page})=>{

    await page.goto("https://demoqa.com/alerts");
    
    await page.on('dialog',async (dialog)=>{
       console.log("alert type: " + dialog.type());
       await page.waitForTimeout(1000);
       console.log("message:" + dialog.message());
        await dialog.accept();
    })
    await page.click('button#alertButton');
    
});

test("prompt alert",async({page})=>{
    
    await page.goto("https://demoqa.com/alerts");
    
    await page.on('dialog',async (dialog)=>{
       console.log("alert type: " + dialog.type());
       await page.waitForTimeout(1000);
       console.log("message:" + dialog.message());
       await dialog.accept("playwright");
       //await dialog.dismiss();
       
    })
    await page.click('button#promtButton');
    await expect(await page.locator("span#promptResult")).toContainText("playwright");
});

test("confirm alert",async({page})=>{
    
    await page.goto("https://demoqa.com/alerts");
    
    //await page.on('dialog',async (dialog)=>{
           await page.once('dialog',async (dialog)=>{
       console.log("alert type: " + dialog.type());
       await page.waitForTimeout(1000);
       console.log("message:" + dialog.message());
       //await dialog.accept();
       await dialog.dismiss();
       
    })
    await page.click('button#confirmButton');
    //await expect(await page.locator("span#confirmResult")).toContainText("Ok");
    await expect(page.locator("span#confirmResult")).toContainText("Cancel");

});

test.only("delay alert",async({page})=>{
    
    await page.goto("https://demoqa.com/alerts");
    
    //await page.on('dialog',async (dialog)=>{
    await page.once('dialog',async (dialog)=>{
        await page.waitForTimeout(1000);
       console.log("alert type: " + dialog.type());
       console.log("message:" + dialog.message());
       //await dialog.accept();
       await dialog.dismiss();
       
    })
    await page.click('button#timerAlertButton');
    await page.waitForTimeout(6000);

});