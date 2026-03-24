import {test,expect,Locator}from '@playwright/test';
test("playe=wright locators",async({page})=>{

    await page.goto("https://www.facebook.com/");
    const createnewaccount=page.getByRole("link",{name:'Create new account'});
    await createnewaccount.click();
    await page.getByLabel('First name').fill('nagaraju');
    await page.locator('#_R_1kl2p4jikacppb6amH1_').fill('kg');
    //await page.waitForTimeout(3000);

})