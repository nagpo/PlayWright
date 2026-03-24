import{Page,Locator}from "@playwright/test";
import { promises } from "node:dns";

export class LoginPage{

private readonly page: Page;
private readonly loginlink: Locator;
private readonly emailInput: Locator;
private readonly passwordInput:Locator;
private readonly loginbutton: Locator;
private readonly searchpage:Locator

constructor(page: Page){
    this.page =page;
    this.loginlink=this.page.getByRole("button",{name:'Login'});
    this.emailInput=this.page.locator('#loginEmail');
    this .passwordInput=this.page.locator('#loginPassword');
    this.loginbutton=this.page.locator("button[data-testid='login-submit-btn']");
    this .searchpage=this.page.locator('#searchInput');
}
//action mehods
async clickloginLink():Promise<void>
{
await this.loginlink.click();
}
async enterEmail(username:string):Promise<void>
{
    await this.emailInput.fill(username);
}
async enterpassword(password:string):Promise<void>
{
    await this.passwordInput.fill(password);
}
async clickLoginButton():Promise<void>
{
    await this.loginbutton.click();
}
async sreachBox():Promise<void>
{
    await this.searchpage.click();
}
async login (username:string,password:string){
    await this.clickloginLink();
    await this.enterEmail(username);
    await this.enterpassword(password);
    await this.clickLoginButton()
    await this.sreachBox()
}
}


