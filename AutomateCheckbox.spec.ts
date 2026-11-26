// Home Assignment: Leafground Checkbox
import { test, expect, Page } from "@playwright/test";


test("Leafground checkbox page", async ({ page }) => {
    test.setTimeout(120000);

    //Load the url
    await page.goto("https://leafground.com/checkbox.xhtml", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2000)

    //Click Basic Check box
    await page.locator("//span[text()='Basic']").click();
    await page.waitForTimeout(2000)

    //Click Notification Check box
    await page.locator("//span[text()='Ajax']").click();
    await page.waitForTimeout(2000)

    //Assert the alert
    await expect(page.locator("//div[@role='alert']")).toBeVisible();
    await page.waitForTimeout(2000)

    // Click favourite language
    await page.locator("//label[text()='Python']/preceding-sibling::div").click();
    await page.waitForTimeout(2000)

    // Click tri state check box
    await page.locator("//div[contains(@id, 'TriState')]").click();
    await page.waitForTimeout(2000)

    // Assert tri state check box
    await expect(page.locator("//span[text()='State has been changed.']")).toBeVisible();
       await page.waitForTimeout(2000)

    // Click toggle Switch
    await page.locator("//div[@class='ui-toggleswitch-slider']").click();
    await page.waitForTimeout(2000)

    // Check if check box is disabled
    await expect(page.locator("[aria-label='Disabled']")).toBeDisabled();

    //Select multiple options on the page
    await page.locator("//input[contains(@id, 'multiple_focus')]/parent::div/parent::div").click();
    await page.waitForTimeout(2000)

    await page.locator("//li[@data-item-value='Miami']/label").click();
    await page.waitForTimeout(2000)

    await page.locator("//li[@data-item-value='Berlin']/label").click();
    await page.waitForTimeout(2000)

    await page.locator("//li[@data-item-value='Barcelona']/label").click();
    await page.waitForTimeout(2000)

    await page.locator("//li[@data-item-value='Amsterdam']/label").click();
    await page.waitForTimeout(2000)

    await page.locator("//li[@data-item-value='Rome']/label").click();
    await page.waitForTimeout(2000)

    await expect(page.locator("(//label[text()='Rome'])[2]")).toBeChecked();
    await page.waitForTimeout(2000)
    
});