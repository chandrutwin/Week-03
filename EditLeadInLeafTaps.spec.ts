import { test, expect } from "@playwright/test";

test("Assignment 2: Edit Lead", async ({ page }) => {
    // 1. Launch the browser and open leaftaps
    await page.goto("http://leaftaps.com/opentaps/control/main", { waitUntil: "domcontentloaded" });

        // 2-4. Enter username and password, then click Login

    await page.locator('//input[@id="username"]').fill('democsr');
    await page.locator('//input[@id="password"]').fill('crmsfa');
    await page.locator('//input[@class="decorativeSubmit"]').click();

    // 5-7. Click CRM/SFA, then Leads, then Create Lead    
    
    await page.locator('//a[contains(text(),"CRM/SFA")]').click();
    await page.locator('//div[@class="x-panel-header"]/a[text()="Leads"]').click();
    await page.locator('//ul[@class="shortcuts"]//a[text()="Create Lead"]').click();

    // 8-10. Enter company name, first name and last name
    await page.locator('#createLeadForm_companyName').fill('Nium');
    await page.locator('#createLeadForm_firstName').fill('Chandru');
    await page.locator('#createLeadForm_lastName').fill('Kumar');

    // 11. Click Create Lead
    await page.locator('//input[@name="submitButton"]').click();

    // 12-14. Click Edit, change the company name, click Update
    await page.waitForLoadState("load");
    await page.locator("//a[text()='Edit']").click();
    
    await page.waitForLoadState("domcontentloaded");

    await page.locator("//input[@id='updateLeadForm_companyName']").fill("Fintech");
    await page.locator(".smallSubmit[value='Update']").click();

    // Verify the company name was updated
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("#viewLead_companyName_sp")).toContainText("Fintech");
});