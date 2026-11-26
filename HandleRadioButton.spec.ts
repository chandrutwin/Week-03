import {test,expect} from "@playwright/test"

test("Handling Radio buttons", async({page}) =>{

await page.goto("https://leafground.com/radio.xhtml")

//Identify and assert the default selected radio button
const defaultSelectedRadioButton = page.locator("//input[@value='Option3']/following::span/following::label[text()='Safari']")

await expect(defaultSelectedRadioButton).toBeChecked()
//Click most favorite browser and assert that the browser is enabled.
const favouriteBrowser = page.locator("(//label[text()='Edge'])[1]")

await favouriteBrowser.check();

await expect(favouriteBrowser).toBeEnabled()

//Click one of the cities
await page.locator('label', { hasText: 'Bengaluru' }).click()

//Select the age group
await page.locator("label", { hasText: "41-60 Years" }).click();

const ageGroup = page.getByRole("radio", { name: "41-60 Years" });
await expect(ageGroup).toBeChecked();
})
