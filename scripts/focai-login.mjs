import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

export function launchChrome() {
  const options = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' }
  return chromium.launch(options)
}

// A raiz redireciona pelo React, e o HTML inicial de /login só verifica a
// sessão. Validar o DOM já hidratado sem abrir o popup do Google.
export async function checkLogin(page, entry, timeout = 15000) {
  const login = new URL('/login', entry)
  const started = performance.now()
  const remaining = () => Math.max(1, Math.ceil(timeout - (performance.now() - started)))
  let failed = false
  page.on('pageerror', () => { failed = true })
  page.on('response', response => {
    if (new URL(response.url()).origin === login.origin && response.status() >= 400) failed = true
  })
  const response = await page.goto(entry, { waitUntil: 'domcontentloaded', timeout })
  assert.equal(response?.status(), 200, 'resposta HTTP inesperada')
  await page.waitForURL(login.href, { waitUntil: 'commit', timeout: remaining() })
  const main = page.locator('main')
  const heading = main.locator('h1')
  await heading.waitFor({ state: 'visible', timeout: remaining() })
  assert.equal((await heading.innerText({ timeout: remaining() })).trim(), 'FocAI', 'marca incorreta')
  const action = main.getByRole('button', { name: 'Continuar com Google', exact: true })
  await action.waitFor({ state: 'visible', timeout: remaining() })
  assert.ok(await action.isEnabled({ timeout: remaining() }) &&
    (await action.getAttribute('aria-busy', { timeout: remaining() })) !== 'true', 'botão indisponível')
  // trial executa somente as verificações de visibilidade e interação.
  await action.click({ trial: true, timeout: remaining() })
  const credentials = page.locator('form, input[type="email"], input[type="password"], input[autocomplete="email"]')
  assert.equal(await credentials.count(), 0, 'formulário de credenciais no login público')
  // O anunciador de rotas do Next usa role="alert" fora de main.
  assert.equal(await main.locator('[role="alert"]:visible').count(), 0, 'alerta no login')
  assert.ok(!failed && page.url() === login.href, 'erro de carregamento ou destino inesperado')
  return Math.round(performance.now() - started)
}
