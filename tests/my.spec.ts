import{test,expect} from '@playwright/test';

test("verify the title",async ({ page }) =>{
   await page.goto("http://127.0.0.1:5500/tests/PlayWrightlocatersDemo.html");

   await page.getByPlaceholder("username").fill("admin");
   await page.getByPlaceholder("password").fill("1234");
   await page.getByRole("button",{name:"Login"}).click();

});