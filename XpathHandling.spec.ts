import { expect, test } from "@playwright/test"

test("Account creation using xpath", async ({ page }) => {

    test.setTimeout(180000);

    await page.goto("https://login.salesforce.com/")

    await page.locator("//input[@id='identifier-11']").fill("mmsmcid141@gmail.com")

    await page.keyboard.press("Enter")

    await page.locator("//input[@name='password']").fill("Nidavellir@9")

    await page.locator("//button[text()='Log In']").click()

    await page.waitForTimeout(2000)

    await page.waitForLoadState("domcontentloaded")

    await page.waitForTimeout(5000)

    await page.locator("//div[@class='slds-icon-waffle']").click()

    await page.waitForTimeout(5000)

    await page.locator("//button[text()='View All']").click()

    await page.waitForTimeout(2000)

    let searchBox = await page.locator("//input[@placeholder='Search apps or items...']")
    await searchBox.click()
        await page.waitForTimeout(2000)

    await searchBox.fill("Accounts")
        await page.waitForTimeout(2000)

    await page.keyboard.press("Enter")

    await page.waitForTimeout(5000)


    await page.locator("//a[@data-label='Accounts']").click()

        await page.waitForTimeout(2000)


    await page.waitForLoadState("domcontentloaded")

    // Click New button
    await page.locator("//a[@title='New']/div").click()

        await page.waitForTimeout(2000)

// Enter Account Name
    await page.locator("//div[@part='input-container']/input[@name='Name']").fill("Chandru Kumar")

    // Provide rating
    await page.locator("//button[@aria-label='Rating']").click()

        await page.waitForTimeout(2000)


    await page.locator("//span[text()='Hot']").click()

        await page.waitForTimeout(2000)

    // Select Type

   // Open the Type dropdown
await page.locator("//button[@aria-label='Type']").click();

// Choose one option from the open list
await page.locator("//div[@role='listbox']//span[@class='slds-media__body' and normalize-space()='Prospect']").click();

// Open the Industry dropdown
await page.locator("//button[@aria-label='Industry']").click();

// Use only the listbox that is currently visible
const industryList = page.locator("//div[@role='listbox']").filter({ visible: true });
await expect(industryList).toBeVisible();

// Print the options so you can confirm the exact text
console.log(await industryList.locator(".slds-media__body").allInnerTexts());

await industryList.locator("//span[@class='slds-media__body' and normalize-space()='Chemicals']").click();

await page.waitForTimeout(2000)
        
        //Select a value for Ownership
    await page.locator("//button[@aria-label='Ownership']").click()

        await page.waitForTimeout(2000)

    await page.locator("//div[@role='listbox']//span[@class='slds-media__body' and normalize-space()='Private']").click()

        await page.waitForTimeout(2000)

    await page.locator("//button[@name='SaveEdit']").click()

        await page.waitForTimeout(2000)

    await expect(page.locator("//span[@title='We found no potential duplicates of this Account.']"))

    
    console.log("New account created successfully")

})