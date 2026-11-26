import {test,expect} from "@playwright/test"

test("Implementing various wait strategies in Leafground Wait", async({page}) =>{

await page.goto("https://leafground.com/waits.xhtml")

//Wait for an element to become visible before interacting with it
const waitForElementToBeVisible = page.locator("(//span[text()='Click'])[1]")
waitForElementToBeVisible.click();

//wait for 11 seconds
await expect(page.locator("//span[text()='I am here']")).toBeVisible({timeout:11000})

// click the invisible element
const visibleElement = await page.locator("(//span[text()='Click'])[2]").click();
//Wait for an element to disappear
await expect.soft(page.locator("//span[text()='I am about to hide']")).toBeHidden({timeout:11000})

//Wait for an element to become clickable

//Click the First button
 await page.locator("//span[text()='Click First Button']").click()

 // Assert the click
await expect(page.locator("//span[text()='Click Second']")).toBeVisible()
await expect(page.locator("//span[text()='Click Second']")).toBeEnabled()

//Check for text changes within an element
await page.locator("(//span[text()='Click'])[3]").click();

//Assert if 'Did you notice?' button is present
await expect(page.locator("//span[text()='Did you notice?']")).toContainText("Did you notice?", {timeout:11000})

})