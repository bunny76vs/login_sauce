import{expect,test} from "@playwright/test"
test("validate login",async function ({page}) {
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        await page.getByPlaceholder("Username").fill("Admin")
        await page.locator("//input[@type='password']").fill("admin123")
        await page.locator("//button[@type='submit']").click()
        await page.waitForTimeout(2000)
        await page.waitForURL("**/dashboard/**")
        await expect (page.getByText("Dashboard").first()).toBeVisible()
        await page.locator("//span[@class='oxd-userdropdown-tab']").click()
        await page.getByRole('menuitem', { name: 'Logout' }).click();
        await expect (page.getByText("Forgot your password?")).toBeVisible()
})
