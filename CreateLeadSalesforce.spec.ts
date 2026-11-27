import { expect, test } from "@playwright/test"

test("Create lead in salesfoce app", async ({ page }) => {
    
 test.setTimeout(180000);

    await page.goto("https://login.salesforce.com/")

    await page.locator("[placeholder='Enter your email address...']").fill("mmsmcid141@gmail.com")

    await page.keyboard.press("Enter")

    await page.locator("[name=password]").fill("Nidavellir@9")

    await page.locator("[type='button']").last().click()

    await page.waitForLoadState("domcontentloaded")

    await page.waitForTimeout(5000)

    await page.locator("a[title='Leads']").click();
  
    await page.waitForLoadState("domcontentloaded");

    await page.locator("[name='New']").click()

    await page.locator("[name='salutation']").click()

    await page.locator("[role='option'] [title='Mr.']").click()

    await page.locator("[placeholder='Last Name']").fill("Kumar")

    await page.locator("[name='Company']").fill("Nium")

    await page.locator("[name='SaveEdit']").click()

    await expect(page.getByRole('button', { name: 'Mark Status as Complete' })).toBeVisible()

    await expect(page.locator("[class='uiOutputText']")).toBeVisible()

    console.log("Lead is created successfully")

})

