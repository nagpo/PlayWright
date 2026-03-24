import {test,expect,Locator}from '@playwright/test';
test("playwright locatore2",async({page})=>{

    await page.goto ("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.locator("#username").fill("Nagaraju");
    //get by role
    await page.getByRole("button",{name:'Primary Action'}).click();
    await page.getByRole('checkbox',{name:' Accept terms'}).check();
    //get by lable
    await page.getByLabel("Email Address:").fill("Sujatha@love.com");
    await page.getByLabel("Password:").fill("nagaraju");
    await page.getByLabel("Your Age:").fill("36");
    await page.getByRole("radio",{name:" Standard"}).check();
    //get by  placeholder
    await page.getByPlaceholder("Enter your full name").fill("I Love ");
await page.getByPlaceholder("Phone number").fill("12345678888");

await page.getByPlaceholder("Type your message here...").fill("My name is Nagaraju ,I have 5.3 years of experiance in both manual testing as well as automation testing");
await page.getByPlaceholder("Search products...").fill("Mobiles");
//get by alttext
await expect(page.getByAltText("logo image")).toBeVisible();
//get by title
const title:Locator=page.getByTitle("Home page link");
await expect(title).toHaveText("Home");
const tooltip:Locator=page.getByTitle("Tooltip text");
await expect(tooltip).toHaveText("This text has a tooltip");
//get by testid
await expect(page.getByTestId("edit-profile-btn")).toHaveText("Edit Profile");
await page.waitForTimeout(5000);
});