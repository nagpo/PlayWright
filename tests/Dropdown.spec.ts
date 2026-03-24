import{test,expect,Locator} from "@playwright/test";
test("verify the Droupdown" ,async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    //1.Select by Visiualtext
  // await page.locator('#country').selectOption('India');
  //2.select by value attribute 
  //await page.locator('#country').selectOption({value:"usa"})

//3select by lable
  //await page.locator('#country').selectOption({label:'Germany'});
  //select by index
  //await page.locator('#country').selectOption({index:7});

  //await page.waitForTimeout(5000);

//check the no.of ptions in dropdown
  const dropdownlist:Locator=page.locator('#country>option');
  expect(dropdownlist).toHaveCount(10);
//check the option present imthe dropdown or not
const optionText:String[]=(await dropdownlist.allTextContents()).map(text=>text.trim());
expect (optionText).toContain('Japan');
console.log(optionText);

});
test.only("multi-select dropdowns",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
await page.locator('#colors').selectOption(['Red','Blue','Green']);
await page.waitForTimeout(4000);

})