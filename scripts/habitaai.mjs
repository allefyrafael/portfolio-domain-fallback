import assert from 'node:assert/strict'

// Ensaio com valores sintéticos. O modelo estático calcula no próprio navegador.
export async function checkEstimate(page, entry, timeout = 20000) {
  const started = performance.now()
  const remaining = () => Math.max(1, Math.ceil(timeout - (performance.now() - started)))
  let failed = false
  page.on('pageerror', () => { failed = true })
  await page.route('**/*', route => {
    const req = route.request()
    if (!['GET', 'HEAD'].includes(req.method()) || (req.isNavigationRequest() && req.url() !== entry)) {
      if (req.isNavigationRequest() || new URL(req.url()).origin === new URL(entry).origin) failed = true
      return route.abort()
    }
    return route.fallback()
  })
  const response = await page.goto(entry, { waitUntil: 'domcontentloaded', timeout })
  assert.equal(response?.status(), 200)
  const form = page.locator('#prediction-form')
  const button = form.locator('#btn-predict')
  const fill = (id, value) => form.locator('#' + id).fill(value, { timeout: remaining() })
  await page.waitForFunction(() => document.querySelector('#location')?.options.length > 1 &&
    document.querySelector('#btn-predict:enabled'), null, { timeout: remaining() })
  const ready = Math.round(performance.now() - started)

  async function idle() {
    // Inspecionar no mesmo ciclo da interação, sem esperar o botão se recuperar.
    assert.ok(await button.evaluate(b => !b.disabled && !b.classList.contains('loading') &&
      b.getAttribute('aria-busy') !== 'true', null, { timeout: remaining() }), 'botão ocupado')
  }
  await fill('area', '100')
  await fill('rooms', '5')
  for (const baths of ['2', '0', '6']) {
    if (baths === '0') await form.locator('#location').selectOption('1st phase jp nagar', { timeout: remaining() })
    await fill('bathrooms', baths)
    await button.tap({ timeout: remaining() })
    await idle()
    const field = baths === '2' ? 'location' : 'bathrooms'
    assert.equal(await form.locator('#' + field).getAttribute('aria-invalid', { timeout: remaining() }), 'true', 'validação ausente')
    assert.equal(await page.locator('.prediction-price:visible').count(), 0)
  }
  await fill('rooms', '2')
  await fill('bathrooms', '2')
  const tap = performance.now()
  await button.tap({ timeout: remaining() })
  const result = page.locator('.prediction-price')
  await result.waitFor({ state: 'visible', timeout: remaining() })
  assert.match((await result.innerText({ timeout: remaining() })).trim(), /^R\$\s*539\.940,00$/)
  await idle()
  assert.ok(!failed && page.url() === entry, 'erro ou navegação inesperada')
  return [ready, Math.round(performance.now() - tap)]
}
