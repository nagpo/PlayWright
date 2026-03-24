import{test,expect,Locator} from "@playwright/test"
test("Verify text boxes",async({page})=>{
    await page.goto("https://demo.guru99.com/test/radio.html");
    let Checkbox:Locator=page.locator('#vfb-6-0');
    await Checkbox.check();


    const days:String[]=['checkbox1','checkbox2','checkbox3'];
    const checkboxs:Locator[]=days.map(index=> page.getByLabel('index'));
    expect (checkboxs.length).toBe(3);
    

})