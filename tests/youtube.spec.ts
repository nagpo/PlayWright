import{test}from '@playwright/test';
test ("youtube video",async({page})=>{


    await page.goto("https://youtu.be/4mJXRJG7EC0");
    await page.waitForTimeout(50000);
})