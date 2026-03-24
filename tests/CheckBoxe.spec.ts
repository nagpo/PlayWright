import{test,expect,Locator}from '@playwright/test';

test("checkboxes",async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");
const testbox:Locator=page.getByPlaceholder("Enter Name");
await expect(testbox).toBeVisible();
await expect(testbox).toBeEnabled();
await (testbox).fill("Nagaraju");
const entervalue:String=await (testbox).inputValue();
console.log("Input value of frist name",entervalue);
expect (entervalue).toBe("Nagaraju");
})
test("radio button",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const maleradio:Locator=page.locator('#male');
    await expect(maleradio).toBeVisible();
    await expect(maleradio).toBeEnabled();
    expect( await maleradio.isChecked()).toBe(false);
    await maleradio.check();
    await  expect (maleradio).toBeChecked();
    await page.waitForTimeout(3000);
})
test.only("verift the checkboxes",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    let sundybox:Locator=page.locator("#sunday");
//await sundybox.check();
//expect(sundybox).toBeChecked();
//2. select all checkboxes and asser each is checked
const days:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const checkboxe:Locator[]=days.map(index=> page.getByLabel(index));
expect(checkboxe.length).toBe(7);
//3. select all checkboxes
for(let checkb of checkboxe){
    await checkb.check();
       expect(checkb).toBeChecked();
       for(const checkk of checkboxe.slice(-3)){
        await checkkuncheck();
        await expect(checkk).not.toBeChecked();
       }
       }
       //4.randomly select checkboes -select checkboxes by index{1,4,7} and assert
       /*const indexes:number[]=[0,4,6];
       for(const i of indexes)
       {
        checkboxe[i].check();
        await expect(checkboxe[i]).toBeChecked();
       }*/
       
               await page.waitForTimeout(3000);
});
test.skip("verift the amzon checkbox",async({page})=>{
    await page.goto("https://www.amazon.in/");
    //await page.getByRole("button",{name:"Continue shopping"}).click();
    const searchbox:Locator=page.getByPlaceholder("Search Amazon.in");
    await searchbox.fill("vivo");
    await page.locator("#nav-search-submit-button").click();
    await page.locator('div:has-text("512 GB & above")input[type=checkbox]').click();
    await page.waitForTimeout(3300)

})
