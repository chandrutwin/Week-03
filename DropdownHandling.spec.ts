import { test, expect } from "@playwright/test";

test("Dropdown Handling", async ({ page }) => {
    
    await page.goto("https://leafground.com/select.xhtml");

    // Select your favorite UI automation tool using the different select options
    //Select by label
    await page.locator("[class='ui-selectonemenu']").selectOption({ label: 'Cypress' });

    //Select by Index
    await page.locator("[class='ui-selectonemenu']").selectOption({ index: 1 });

 
    //Get the count and print all the values
    let tool = await page.locator("[class='ui-selectonemenu']>option");

    let toolCount = await tool.count();
    console.log(`The count of tools in dropdown is: ${toolCount}`)

    for (let i = 0; i < toolCount; i++) {
        const favTool = await tool.nth(i).innerText();
        console.log(`The different tools are: ${favTool}`);
    }

    //Choosing preferred Country
    await page.locator("//label[text()='Select Country']").click();

    await page.getByRole("option", { name: "USA" }).click();

    //Choosing preferred City
    await page.locator("//label[text()='Select City']").click();

    await page.getByRole("option", { name: "New York" }).click();

    //Confirm City specific to the Country is loaded

    await expect(page.getByRole("option", { name: "New York" })).toBeVisible();

    //Choosing three courses from the dropdown
    await page.locator("[aria-label='Show Options']").click();

    await page.locator("[data-item-value='PostMan']").click();

    await page.locator("[aria-label='Show Options']").click();

    await page.locator("[data-item-value='JMeter']").click();

    await page.locator("[aria-label='Show Options']").click();

    await page.locator("[data-item-value='RestAssured']").click();

    let selectLanguage = await page.locator("//label[text()='Select Language']");

    await selectLanguage.click();

    //Choose a language and print all the values from the dropdown.
    let languageOptions = await page.locator("//li[contains(@id, 'lang')]").allInnerTexts();
    console.log("The language options are:", languageOptions);

    await page.locator("[data-label='English']").click();

    await page.locator("//label[text()='Select Values']").click();

    await page.getByRole("option", { name: "Two" }).click();

})

