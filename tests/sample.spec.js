import {test,expect} from '@playwright/test';

test("sample login", async ({ page }) =>{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator('//input[@id="username"]').fill('student');
    await page.locator('//input[@id="password"]').fill('Password123');
    await page.locator('//button[@id="submit"]').click();
    await expect(page.locator('//h1')).toHaveText('Logged In Successfully');
})

test("linksFound", async ({ page }) => {
    await page.goto("https://practicetestautomation.com/practice-test-login/");
   const link = await  page.locator('a').evaluateAll(allLinks=>allLinks.map(a=>a.href));
   console.log("link is : ",link);
})