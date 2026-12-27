import assert from 'node:assert/strict'
import { test, before, after } from 'node:test'
import { checkLogin, launchChrome } from './focai-login.mjs'

let browser
before(async () => { browser = await launchChrome() })
after(async () => { await browser?.close() })

const origin = 'https://focai.example.test'
const heading = '<h1>FocAI</h1>'
const button = '<button onclick="document.title=\'clicado\'">Continuar com Google</button>'
const login = heading + button
const title = '<title>Focai — Gestão Financeira Inteligente</title>'
const loading = title + '<main role="status">Verificando sessão</main>'

async function fixture(t, path, html, timeout = 1500) {
  const context = await browser.newContext({ serviceWorkers: 'block' })
  t.after(() => context.close())
  await context.route('**/*', route => route.fulfill({
    status: route.request().url() === origin + path ? 200 : 404,
    contentType: 'text/html; charset=utf-8', body: html.includes('<main') ? html : '<main>' + html + '</main>',
  }))
  const page = await context.newPage()
  await checkLogin(page, origin + path, timeout)
  assert.notEqual(await page.title(), 'clicado', 'o teste não deve acionar o botão')
}

for (const path of ['/', '/login']) {
  test('aguarda a montagem do login a partir de ' + path, async t => {
    const mount = '<script>setTimeout(() => { history.replaceState(null, "", "/login"); document.body.innerHTML = ' +
      JSON.stringify('<main>' + login + '</main><div role="alert">Rota</div>') + ' }, 50)</script>'
    await fixture(t, path, loading + mount, 5000)
  })
}

for (const [name, path, html, reason] of [
  ['raiz sem redirecionamento', '/', title + login, /Timeout/],
  ['apenas o HTML de carregamento', '/login', loading, /Timeout/],
  ['título correto e marca antiga', '/login', title + login.replace('FocAI', 'FocaAI'), /marca incorreta/],
  ['login indisponível', '/login', title + heading + '<div role="alert">Login indisponível</div>', /Timeout/],
  ['botão oculto', '/login', title + login.replace('<button', '<button hidden'), /Timeout/],
  ['botão bloqueado', '/login', title + login.replace('<button', '<button disabled'), /botão indisponível/],
  ['botão ocupado', '/login', title + login.replace('<button', '<button aria-busy="true"'), /botão indisponível/],
  ['formulário de e-mail', '/login', title + login + '<form><input type="email"></form>', /formulário/],
  ['campo de senha oculto', '/login', title + login + '<input hidden type="password">', /formulário/],
  ['erro na sessão', '/login', title + login + '<div role="alert">Erro</div>', /alerta/],
  ['exceção de JavaScript', '/login', title + login + '<script>throw new Error()</script>', /erro de carregamento/],
]) {
  test('rejeita HTTP 200 com ' + name, async t => {
    await assert.rejects(fixture(t, path, html), reason)
  })
}
