const{expect, chromium}= require('@playwright/test');


exports.multitab=class multitab{

    constructor(page){
        this.page= page;
        this.separatewindows='//a[text()="Open Seperate Multiple Windows"]';
        this.buttonclick='//button[@onclick="multiwindow()"]';
        this.downloadsLink='//span[text()="Downloads"]';

    }
    async launchUrl(url){
        await this.page.goto(url);
    }
    async separatewindowsbuttonfunction(){
        await this.page.locator(this.separatewindows).click();
        await this.page.locator(this.buttonclick).click();
    }
   
   

}