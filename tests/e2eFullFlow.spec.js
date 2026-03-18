import { time } from "console";
import { test, expect } from "./pages/fixtures.js";
import testData from "./testData.js";

// End-to-End Full Flow Test
test("AI Strategy Agent - End-to-End Flow", async ({
  authenticatedPage: page,
}) => {
  test.setTimeout(400000); // Set timeout to 6 minutes for the full flow
  await test.step("Full strategy creation and objectives flow", async () => {
    // Login verification already handled by authenticatedPage fixture
    // Now proceed directly to the application
    await page.goto(testData.homepage);
    await page.getByRole("link", { name: "AI Strategy Agent" }).click();
    //after clicking move away from the element to avoid stale element reference error
    await page.mouse.move(0, 0);
    await page
      .locator("div")
      .filter({ hasText: /^Build comprehensive company strategy$/ })
      .first()
      .click();
    await page
      .getByRole("textbox", { name: "Strategy Name *" })
      .fill(testData.strategy.name);
    await page
      .getByRole("button", { name: "Create Comprehensive Strategy" })
      .click();
    // await expect(
    //   page.getByRole("heading", { name: testData.strategy.name }),
    // ).toBeVisible();
    console.log(`AI Strategy ${testData.strategy.name} created successfully`);

    // Edit strategy name
    await page.getByRole("button", { name: "Edit strategy name" }).click();
    await page.getByRole("textbox").nth(1).fill(testData.strategy.updatedName);
    console.log(`AI Strategy name updated to ${testData.strategy.updatedName}`);
    await page.getByRole("textbox").nth(1).press("Enter");
    await expect(
      page.getByRole("heading", { name: testData.strategy.updatedName }),
    ).toBeVisible();

    // verify Strategy steps for "1. Objectives & KPIs  2. Technology Readiness  3. Data Readiness  4. AI Readiness  5. Responsible AI 6. Use Cases
    await expect(
      page.getByRole("heading", { name: "AI Strategy Assistant" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Strategy Tasks" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", {
        name: "1. Objectives & KPIs",
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", {
        name: "2. Technology Readiness",
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "3. Data Readiness", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "4. AI Readiness", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "5. Responsible AI", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "6. Use Cases", exact: true }),
    ).toBeVisible();

    // Navigate to Objectives & KPIs
    // await page.getByRole('heading', { name: 'AI Strategy Assistant' }).click();
    // await page.getByRole('heading', { name: 'Strategy Tasks' }).click();

    await page.getByText("What are you looking to").click(); //after newly created
    await page
      .getByRole("textbox", { name: "Describe your overall AI" })
      .click();
    await page
      .getByRole("textbox", { name: "Describe your overall AI" })
      .fill(testData.aiGoal);
    await expect(
      page.getByRole("textbox", { name: "Describe your overall AI" }),
    ).toHaveValue(testData.aiGoal);

    // Add objectives
    await page.getByRole("button", { name: "Add Objective" }).click();
    await page
      .getByRole("textbox", { name: "Objective title (e.g.," })
      .fill(testData.objectives[0].title);

    await expect(page.getByText(testData.objectives[0].title)).toBeVisible();

    // Add KPI to first objective
    await page.getByRole("button", { name: "Add KPI" }).click();
    await page
      .getByRole("textbox", { name: "KPI name (e.g., Customer" })
      .first()
      .fill(testData.kpis[0].name);
    await page
      .getByRole("textbox", { name: "Target" })
      .fill(testData.kpis[0].target);
    await expect(page.getByText(testData.kpis[0].name)).toBeVisible();

    await page.getByRole("button", { name: "Save Objectives & KPIs" }).click();
    await expect(
      page
        .locator("div")
        .filter({ hasText: /^Saving\.\.\.$/ })
        .first(),
    ).toBeVisible();
    //    await expect(page.locator('div').filter({ hasText: /^Saving\.\.\.$/ }).first()).not.toBeVisible(); wait for this selector not to be visible
    await page.waitForSelector('div:has-text("Saving...")', {
      state: "hidden",
    });
    await expect(
      page
        .locator("div")
        .filter({ hasText: /^Saving\.\.\.$/ })
        .first(),
    ).not.toBeVisible();
  });

  await test.step("Technology Readiness step", async () => {
    // Navigate to Technology Readiness
    await page
      .locator("span")
      .filter({ hasText: "Technology Readiness" })
      .click();
    await page
      .getByRole("button", {
        name: "2. Technology Readiness Assess current technology infrastructure and capabilities",
      })
      .click();

    // Verify Build vs. Buy Approach section
    await expect(
      page.getByRole("heading", { name: "Build vs. Buy Approach" }),
    ).toBeVisible();

    // Verify that at least some textboxes have values
    const textboxes = page.getByRole("textbox");
    const count = await textboxes.count();
    let filledCount = 0;

    for (let i = 3; i < 9; i++) {
      const value = await textboxes.nth(i).inputValue();
      if (value.trim() !== "") {
        filledCount++;
      }
    }

    await expect(filledCount).toBeGreaterThan(0); // At least one field is filled

    // Verify section labels are visible
    await expect(page.getByText("Cloud Provider")).toBeVisible();
    await expect(page.getByText("CRM System")).toBeVisible();
    await expect(page.getByText("ERP System")).toBeVisible();
    await expect(page.getByText("Data Storage")).toBeVisible();
    await expect(page.getByText("Core Operating System")).toBeVisible();
    await expect(page.getByText("AI Platform")).toBeVisible();

    await page
      .getByRole("button", { name: "Save Technology Readiness" })
      .click();
  });

  await test.step("Data Readiness step", async () => {
    await page
      .getByRole("button", { name: "3. Data Readiness Evaluate" })
      .click();
    // await page.locator('div:nth-child(14) > .flex.flex-col.gap-1').click();
    await page.getByRole("button", { name: "Save Data Readiness" }).click();
  });

  await test.step("AI Readiness step", async () => {
    // Navigate to AI Readiness
    await page
      .getByRole("button", { name: "4. AI Readiness Review AI" })
      .click();

    // Verify the three textboxes are editable
    const aiMLTextbox = page.getByRole("textbox", {
      name: "Describe your existing AI/ML",
    });
    const currentAITextbox = page.getByRole("textbox", {
      name: "Describe your current AI",
    });
    const toolsTextbox = page.getByRole("textbox", {
      name: "What tools do you currently",
    });

    // Verify all three textboxes are visible and editable
    await expect(aiMLTextbox).toBeVisible();
    await expect(aiMLTextbox).toBeEditable();

    await expect(currentAITextbox).toBeVisible();
    await expect(currentAITextbox).toBeEditable();

    await expect(toolsTextbox).toBeVisible();
    await expect(toolsTextbox).toBeEditable();

    // Verify that at least some textboxes have values
    const textboxes = page.getByRole("textbox");
    const count = await textboxes.count();
    let filledCount = 0;

    for (let i = 0; i < count; i++) {
      const value = await textboxes.nth(i).inputValue();
      if (value.trim() !== "") {
        filledCount++;
      }
    }

    expect(filledCount).toBeGreaterThan(0); // At least one field is filled

    // Save AI Readiness
    await page.getByRole("button", { name: "Save AI Readiness" }).click();
  });

  await test.step("Responsible AI step", async () => {
    // Navigate to Responsible AI
    await page
      .getByRole("button", { name: "5. Responsible AI Establish" })
      .click();

    // Verify all compliance headings are visible
    await expect(
      page.getByRole("heading", { name: "California Consumer Privacy" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "California Privacy Rights Act" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Virginia Consumer Data" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Colorado Privacy Act (CPA)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Colorado AI Act (CAIA)" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "NIST AI RMF" }),
    ).toBeVisible();

    // Check the first 3 "Applicable" checkboxes
    // First checkbox
    await page.locator(".cursor-pointer.mt-0\\.5").first().click();
    await page.getByText("Applicable").first().click();
    await expect(page.getByText("Applicable").first()).toBeVisible();

    // Second checkbox
    await page
      .locator(
        ".group.p-3.rounded-lg.border.transition-colors.border-border > .flex.items-start > .cursor-pointer",
      )
      .first()
      .click();
    await page.getByText("Applicable").nth(1).click();
    await expect(page.getByText("Applicable").nth(1)).toBeVisible();

    // Third checkbox
    await page
      .locator(
        ".group.p-3.rounded-lg.border.transition-colors.border-border > .flex.items-start > .cursor-pointer",
      )
      .first()
      .click();
    await page.getByText("Applicable").nth(2).click();
    await expect(page.getByText("Applicable").nth(2)).toBeVisible();
  });

  await test.step("Use Cases step", async () => {
    // Navigate to Use Cases
    await page.getByRole("button", { name: "6. Use Cases Define and" }).click();

    // Click Recommend Use Cases button
    await page.getByRole("button", { name: "Recommend Use Cases" }).click();

    // Wait for generating to complete
    await expect(page.getByText("NewGenerating...")).toBeVisible({
      timeout: 5000,
    });
    await page.waitForSelector("text=Generating...", { state: "hidden" });
    await expect(page.getByText("NewGenerating...")).not.toBeVisible();

    // Verify Use Case Prioritization Matrix heading and ROI levels
    await expect(
      page.getByRole("heading", { name: "Use Case Prioritization Matrix" }),
    ).toBeVisible();
    await expect(page.getByText("High ROI")).toBeVisible();
    await expect(page.getByText("Medium ROI")).toBeVisible();
    await expect(page.getByText("Low ROI")).toBeVisible();

    // Extract the use case title dynamically (Predictive Lead Scoring)
    const useCaseTitle1 = await page
      .locator(
        'h4[contenteditable="true"][title="Click to edit use case name"]',
      )
      .first()
      .textContent();
    console.log(`✓ Extracted Use Case Title: ${useCaseTitle1?.trim()}`);
    const useCaseTitle2 = await page
      .locator(
        'h4[contenteditable="true"][title="Click to edit use case name"]',
      )
      .nth(1)
      .textContent();
    console.log(`✓ Extracted Use Case Title: ${useCaseTitle2?.trim()}`);

    // Promote first 2 use cases to Execution
    await page
      .getByRole("button", { name: "Promote use case to Execution" })
      .first()
      .click();
    await page
      .getByRole("button", { name: "Promote use case to Execution" })
      .nth(1)
      .click();

    // Save Use Cases
    await page.getByRole("button", { name: "Save Use Cases" }).click();

    // Verify Generate button is enabled
    const generateButton = page.getByRole("button", { name: "Generate" });
    await expect(generateButton).toBeEnabled();

    await generateButton.click();

    try {
      await page.waitForSelector('button:has-text("Generating")', {
        state: "hidden",
        timeout: 120000,
      });
      await expect(
        page.getByRole("button", { name: "Generating" }),
      ).not.toBeVisible();
      console.log("✓ Generation completed");
    } catch (error) {
      console.log("⚠ Generation button did not appear or timeout occurred");
      throw error;
    }
    //verify complete button is visible and enabled
    const completeButton = page.getByRole("button", { name: "Complete" });
    await expect(completeButton).toBeVisible();
    await expect(completeButton).toBeEnabled();

    //Executive Summary, Implementation buttons should be visible
    await expect(
      page.getByRole("button", { name: "Executive Summary" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Implementation", exact: true }),
    ).toBeVisible();

    //<h3 class="text-xs font-medium text-foreground mb-1">AI Plan Summary</h3>
    await expect(
      page.getByRole("heading", { name: "AI Plan Summary" }),
    ).toBeVisible();

    // Verify executive summary is visible and has content
    // Verify recommendation text content is visible and has text
    const recommendationContent = page
      .locator('div[contenteditable="true"].text-xs')
      .first();
    await expect(recommendationContent).toBeVisible();
    const recommendationText = await recommendationContent.textContent();
    expect(recommendationText?.trim().length).toBeGreaterThan(0);
    console.log(
      `✓ Recommendation content verified - length: ${recommendationText?.trim().length} characters`,
    );

    // Verify Key Recommendations section is visible
    await expect(
      page.getByRole("heading", { name: "Key Recommendations" }),
    ).toBeVisible();
    console.log("✓ Key Recommendations section is visible");

    // Verify readiness score cards are visible with specific values (Data, AI, Regulatory, Use Cases)
    // Target the cards more specifically by their content and structure
    await expect(
      page.locator('div.bg-background >> text="Data"').first(),
    ).toBeVisible();
    await expect(
      page.locator('div.bg-background >> text="AI"').first(),
    ).toBeVisible();
    await expect(
      page.locator('div.bg-background >> text="Regulatory"').first(),
    ).toBeVisible();
    await expect(
      page.locator('div.bg-background >> text="Use Cases"').first(),
    ).toBeVisible();
    console.log("✓ Readiness score cards verified");
    console.log("✓ Executive summary verified - is visible and has content");
    console.log("✓ AI Plan Summary verified - is visible and has text content");

    //verifying the usecases we promoted to execution are visible in execution page
    await page.getByRole("button", { name: "Use Cases", exact: true }).click();
    await expect(page.locator('h4[contenteditable="true"][title="Click to edit use case name"]', { hasText: useCaseTitle1.trim() }).first()).toBeVisible();
    await expect(page.locator('h4[contenteditable="true"][title="Click to edit use case name"]', { hasText: useCaseTitle2.trim() }).first()).toBeVisible();
    console.log("✓ Promoted use cases are visible in Execution page");

    //click on complete button
    await page.getByRole("button", { name: "Complete" }).click();

    //verify naviagted to "https://app.wave2.ai/execution"
    await expect(page).toHaveURL(/.*\/execution$/);
    // verify this heading is visible "AI Execution Agent"
    await expect(
      page.getByRole("heading", { name: "AI Execution Agent" }),
    ).toBeVisible();
    console.log("✓ AI Execution Agent heading is visible");

    // Click on "All Strategies" dropdown to select the updated strategy
    await page.getByRole('combobox').click();

    // Wait for dropdown options to be visible
    await page.waitForTimeout(500);

    // Select the updated strategy name from dropdown
    await page
      .getByRole("option", { name: testData.strategy.updatedName })
      .click();
    console.log(`✓ Selected strategy: ${testData.strategy.updatedName}`);

    // Verify use case titles are visible on the execution page
    await expect(page.locator('div.flex.flex-row.items-start >> span.font-semibold', { hasText: useCaseTitle1.trim() }).first()).toBeVisible();
    await expect(page.locator('div.flex.flex-row.items-start >> span.font-semibold', { hasText: useCaseTitle2.trim() }).first()).toBeVisible();
    console.log("✓ Use case titles verified on Execution Agent page");

  });
});

