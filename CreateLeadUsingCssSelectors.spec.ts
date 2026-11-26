// Home Assignment: Create a Lead using CSS Selectors (leaftaps)

import {test,expect} from "@playwright/test"

test('Create Lead Using CSS Selectors', async({page}) =>{

    test.setTimeout(120000);

// 1. Navigate to the URL
await page.goto('http://leaftaps.com/opentaps/control/main', { waitUntil: "domcontentloaded" })

    // 2-3. Enter username and password
    await page.locator("#username").fill("democsr2");
    await page.locator("#password").fill("crmsfa");

    // 4. Click the Login button
    await page.locator(".decorativeSubmit").click();

    // 5. Click CRM/SFA
    await page.locator("a[href*='crmsfa']").first().click();

    // 6. Click Leads
    await page.locator("a[href*='leads']").first().click();

    // 7. Click Create Lead
    await page.locator("a[href*='createLeadForm']").click();

    // 8-15. Fill the form using CSS selectors only
    await page.locator("#createLeadForm_companyName").fill("Test Company");
    await page.locator("#createLeadForm_firstName").fill("Aadhi");
    await page.locator("#createLeadForm_lastName").fill("Kumar");
    await page.locator("#createLeadForm_personalTitle").fill("Mr");
    await page.locator("#createLeadForm_generalProfTitle").fill("QA Engineer");
    await page.locator("#createLeadForm_annualRevenue").fill("100000");
    await page.locator("#createLeadForm_departmentName").fill("Testing");

    // 16-18. Iterate through all Source dropdown options and print each text
    const sourceDdOptions = page.locator("select#createLeadForm_dataSourceId option");
    const count = await sourceDdOptions.count();
    for (let i = 0; i < count; i++) {
        console.log("Source option:", (await sourceDdOptions.nth(i).textContent())?.trim());
    }

    // 19. Fill the phone number
    await page.locator("#createLeadForm_primaryPhoneNumber").fill("9876543210");

    // 20. Click Create Lead
    await page.locator("input.smallSubmit[value='Create Lead']").click();

    // Verify the lead was created
    await expect(page.locator("#viewLead_companyName_sp")).toContainText("Test Company");
})