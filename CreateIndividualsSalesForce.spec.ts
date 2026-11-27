import {test,expect} from "@playwright/test"

test('Create Individuals in Salesforce',async({page})=>{

test.setTimeout(180000)

   await page.goto('https://login.salesforce.com/')

    await page.locator("[placeholder='Enter your email address...']").fill("mmsmcid141@gmail.com")

    await page.keyboard.press("Enter")

    await page.locator("[name=password]").fill("Nidavellir@9")

    await page.locator("[type='button']").last().click()

    await page.waitForLoadState("domcontentloaded")

     await page.locator(".slds-icon-waffle").click()

    await page.waitForTimeout(2000)

    await page.locator("a[data-label='Individuals']").click()

    await page.locator("a[title='New']").click();

    await page.locator("[placeholder='Last Name']").fill("Kumar")

    await page.locator("[title='Save']").nth(1).click()

    await expect(page.locator("[title='We found no potential duplicates of this Individual.']")).toBeVisible()


})