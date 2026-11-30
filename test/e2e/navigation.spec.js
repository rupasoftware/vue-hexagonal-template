import { expect, test } from '@playwright/test'

test('navigates through the four domains and reloads a nested route', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Seu próximo')
  const navigation = page.getByRole('navigation', { name: 'Principal' })
  for (const [link, route, heading] of [
    ['Serviços', '/services', 'Serviços'],
    ['Sobre', '/about', 'Regras do projeto'],
    ['Contato', '/contact', 'Contato'],
    ['Início', '/', 'Seu próximo'],
  ]) {
    await navigation.getByRole('link', { name: link }).click()
    await expect(page).toHaveURL(new RegExp(route + '$'))
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
    await expect(navigation.getByRole('link', { name: link })).toHaveAttribute('aria-current', 'page')
    expect(await page.locator('html').evaluate((html) => html.scrollWidth <= html.clientWidth)).toBe(true)
  }
  await page.goto('/services')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Serviços', exact: true })).toBeVisible()
  await page.goto('/rota-inexistente')
  await expect(page.getByRole('heading', { name: 'Página não encontrada.' })).toBeVisible()
})

test('validates contact and confirms preview without sending data', async ({ page }) => {
  await page.goto('/contact')
  const button = page.getByRole('button', { name: 'Validar mensagem' })
  await button.click()
  await expect(page.getByLabel('Nome')).toBeFocused()
  await expect(page.getByLabel('E-mail')).toHaveAttribute('aria-invalid', 'true')
  await page.getByLabel('Nome').fill('Pessoa Exemplo')
  await page.getByLabel('E-mail').fill('pessoa@example.com')
  await page.getByLabel('Mensagem').fill('Quero conversar sobre um projeto.')
  await button.click()
  await expect(page.getByRole('status')).toHaveText('Mensagem válida. Nenhum dado foi enviado.')
})
