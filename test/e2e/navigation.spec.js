import { expect, test } from '@playwright/test'

test('navigates through the four domains and reloads a nested route', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Your next')
  const navigation = page.getByRole('navigation', { name: 'Main' })
  for (const [link, route, heading] of [
    ['Services', '/services', 'Services'],
    ['About', '/about', 'Keep business rules'],
    ['Contact', '/contact', 'Contact'],
    ['Home', '/', 'Your next'],
  ]) {
    await navigation.getByRole('link', { name: link }).click()
    await expect(page).toHaveURL(new RegExp(route + '$'))
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
    await expect(navigation.getByRole('link', { name: link })).toHaveAttribute('aria-current', 'page')
    expect(await page.locator('html').evaluate((html) => html.scrollWidth <= html.clientWidth)).toBe(true)
  }
  await page.goto('/services')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Services', exact: true })).toBeVisible()
  await page.goto('/missing-page')
  await expect(page.getByRole('heading', { name: 'Page not found.' })).toBeVisible()
})

test('validates contact and confirms preview without sending data', async ({ page }) => {
  await page.goto('/contact')
  const button = page.getByRole('button', { name: 'Validate message' })
  await button.click()
  await expect(page.getByLabel('Name')).toBeFocused()
  await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true')
  await page.getByLabel('Name').fill('Example Person')
  await page.getByLabel('Email').fill('person@example.com')
  await page.getByLabel('Message').fill('I would like to discuss a project.')
  await button.click()
  await expect(page.getByRole('status')).toHaveText('Message is valid. No data was sent.')
})
