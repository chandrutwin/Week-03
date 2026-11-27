import {test,expect} from "@playwright/test"

test('Edit Individuals in Sales Force', async({page})=>{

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

    await page.getByPlaceholder("Search this list...", { exact: true }).fill("Messi")

    await page.keyboard.press("Enter")

    await page.locator("[class='slds-button slds-button_icon-border slds-button_icon-x-small']").click()

    await page.getByTitle("Edit", { exact: true }).first().click()

    await page.locator("[class='salutation compoundTLRadius compoundTRRadius compoundBorderBottom form-element__row uiMenu']").click()
    
    await page.locator("//a[@role='option' and @title='Mr.']").click()

    let firstName = page.getByPlaceholder("First Name", { exact: true })
    await firstName.clear()
    await firstName.fill("Chandru")

    await page.getByTitle("Save").nth(1).click()

    await page.waitForTimeout(5000)
    
    await expect(page.locator("//a[@href='/lightning/r/0PKak000000VpuHGAS/view']").first()).toContainText("Chandru")
    console.log("Edit Individuals in Sales Force is successful")

})