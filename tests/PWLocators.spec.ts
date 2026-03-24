import {test,expect,Locator} from "@playwright/test";

test("verify the playwright Locators",async({page})=>{

   // await page.goto('https://www.cricbuzz.com/');
    /*await expect(page.getByText("Only Test • India Women tour of Australia, 2026")).toBeVisible();*/
  //1.getByText Locator
   //await page.goto("https://www.flipkart.com/");
   //await expect(page.getByText("Best GadgetS &")).toBeVisible();
//2. getByRole
//await page.getByRole("link",{name: 'Electonics' }).click();
//3. getBy Lable
await page.goto("https://www.facebook.com/");
await page.getByRole("textbox",{name: 'email'}).fill('mobile');
await page.getByRole("textbox",{name: 'Password'}).fill("nagaraju28737");
await page.getByRole("link",{name: 'Create new account' }).click();




});