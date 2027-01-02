import assert from 'node:assert/strict'
import { test, before, after } from 'node:test'
import { launchChrome } from './focai-login.mjs'
import { checkEstimate } from './habitaai.mjs'

let browser
before(async () => { browser = await launchChrome() })
after(async () => { await browser?.close() })

async function simulate(t, defect) {
  const entry = 'https://habitaai.example.test/tools/sip.html'
  const context = await browser.newContext({ hasTouch: true, viewport: { width: 390, height: 844 } })
  t.after(() => context.close())
  await context.route(entry, route => route.fulfill({ contentType: 'text/html; charset=utf-8', body: `
    <form id="prediction-form" novalidate>
      <input id="area"><input id="rooms"><input id="bathrooms">
      <select id="location"><option value=""></option><option>1st phase jp nagar</option></select>
      <button id="btn-predict">Calcular</button>
    </form>
    <script>
      document.querySelector('form').onsubmit = e => {
        e.preventDefault()
        const bathrooms = Number(document.querySelector('#bathrooms').value)
        const id = !document.querySelector('#location').value ? 'location' :
          bathrooms < 1 || bathrooms > 5 ? 'bathrooms' : ''
        if (id) {
          document.getElementById(id).setAttribute('aria-invalid', 'true')
          ${defect}
        } else document.body.insertAdjacentHTML('beforeend', '<p class="prediction-price">R$ 539.940,00</p>')
      }
    </script>` }))
  return checkEstimate(await context.newPage(), entry, 5000)
}

test('aceita correção imediata seguida pela previsão', async t => {
  const times = await simulate(t, '')
  assert.ok(times.length === 2 && times.every(Number.isFinite))
})
for (const [field, change] of [
  ['localização', "if (!bathrooms || id === 'location') document.querySelector('button').disabled = true"],
  ['zero banheiros', "if (bathrooms === 0) document.querySelector('button').classList.add('loading')"],
  ['seis banheiros', "if (bathrooms === 6) document.querySelector('button').setAttribute('aria-busy', 'true')"],
]) {
  test('detecta botão preso após erro de ' + field, async t => {
    await assert.rejects(simulate(t, change), /botão ocupado/)
  })
}
