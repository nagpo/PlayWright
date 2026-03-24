import {test,expect}from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

test("verify the login ",async({page})=>{

    await page.goto('http://127.0.0.1:5500/tests/ecommerce2.html#');
    const loginpage=new LoginPage(page);
    await loginpage.login("admin@gmail.com","12347");
    expect(loginpage.sreachBox()).toBeTruthy
})