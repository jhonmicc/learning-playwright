import { test } from '@playwright/test';


test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:4200/')
  await page.getByText('Forms', { exact: true }).click()
})

test('the first test', async ({ page }) => {
  await page.getByText('Form Layouts', { exact: true }).click()
})

test('navigate to datepicker page', async ({ page }) => {
  await page.getByText('Datepicker', { exact: true }).click()
})
