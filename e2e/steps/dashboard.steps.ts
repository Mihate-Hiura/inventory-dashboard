import { Given, When, Then, BeforeAll, AfterAll, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { chromium, ChromiumBrowser, Page, BrowserContext } from '@playwright/test';

let browser: ChromiumBrowser;
let context: BrowserContext;
let page: Page;

setDefaultTimeout(60000);

BeforeAll(async () => {
  browser = await chromium.launch({ headless: true });
});

Before(async () => {
  context = await browser.newContext();
  page = await context.newPage();
});

After(async () => {
  await page.close();
  await context.close();
});

AfterAll(async () => {
  await browser.close();
});

Given('I navigate to the inventory dashboard', async () => {
  await page.goto('http://localhost:3000');
  // Wait for the loading state to disappear if any
  const loading = page.locator('text=Loading inventory...');
  if (await loading.isVisible()) {
    await loading.waitFor({ state: 'hidden', timeout: 10000 });
  }
  await page.waitForSelector('.glass-card', { state: 'visible' });
});

Then('I should see the dashboard heading {string}', async (heading: string) => {
  await expect(page.locator('h1', { hasText: heading })).toBeVisible();
});

Then('I should see the {string} statistic', async (statName: string) => {
  await expect(page.locator(`text=${statName}`)).toBeVisible();
});

When('I select the {string} filter {string}', async (filterName: string, optionName: string) => {
  const filtersBtn = page.locator('button', { hasText: 'Filters' });
  await filtersBtn.click();
  
  const filterContainer = page.locator('div.rt-Box').filter({ hasText: filterName }).first();
  await expect(filterContainer).toBeVisible();

  const trigger = filterContainer.locator('button[role="combobox"]');
  await trigger.click();

  const option = page.locator(`[role="option"]`, { hasText: optionName }).last();
  await option.click();
});

Then('I should only see vehicles with the text {string} in the table', async (expectedText: string) => {
  await expect(page.locator(`text=${expectedText}`).first()).toBeVisible();
});

Then('I should not see vehicles with the text {string}', async (unexpectedText: string) => {
  await expect(page.locator(`text=${unexpectedText}`)).toHaveCount(0);
});

When('I click {string} for an aging vehicle', async (buttonText: string) => {
  const logActionBtn = page.locator('button', { hasText: buttonText }).first();
  await logActionBtn.click();
});

When('I select {string} from the action dropdown', async (actionName: string) => {
  const dialogCombobox = page.locator('[role="dialog"] button[role="combobox"]').first();
  await dialogCombobox.click();

  const option = page.locator(`[role="option"]`, { hasText: actionName }).last();
  await option.click();
});

When('I enter {string} in the notes textarea', async (notes: string) => {
  const textarea = page.locator('textarea[placeholder="Enter details..."]');
  await textarea.fill(notes);
});

When('I click the {string} button', async (buttonText: string) => {
  const btn = page.locator('button', { hasText: buttonText });
  await btn.click();
});

Then('the action should be logged successfully', async () => {
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
});

Then('I should see {string} on the vehicle row', async (actionName: string) => {
  await expect(page.locator(`text=${actionName}`).first()).toBeVisible();
});

Then(/^I should see the table with the columns: (.*)$/, async (columnsString: string) => {
  const columns = columnsString.split(', ');
  for (const column of columns) {
    await expect(page.locator(`th`, { hasText: column }).first()).toBeVisible();
  }
});
