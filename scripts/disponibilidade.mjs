// Somente páginas públicas e simulação local com valores sintéticos. Sem credenciais.
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'
import { appendFileSync } from 'node:fs'
import { checkEstimate } from './habitaai.mjs'
import { checkLogin, launchChrome } from './focai-login.mjs'

const site = 'allefyrafael.codes'
const focaiLink = '<a href="https://focai.allefyrafael.codes/"'
const pages = [
  ['', '/', 'Allefy Rafael | Portfólio'],
  ['', '/en/', 'Allefy Rafael | Portfolio'],
  ['', '/es/', 'Allefy Rafael | Portafolio'],
  ['', '/casos/focai/', focaiLink],
  ['', '/en/casos/focai/', focaiLink],
  ['', '/es/casos/focai/', focaiLink],
  ['focai.', '/', /<title\b[^>]*>\s*FocAI\b/i],
  ['focai.', '/login', /<title\b[^>]*>\s*FocAI\b/i],
  ['', '/cv-allefy-rafael.pdf', '%PDF-'],
  ['habitaai.', '/tools/sip.html', 'Habita AI'],
  ['habitaai.', '/trends.html', 'Habita AI'],
  ['moda.', '/visao-geral.html', 'Moda em Dados'],
  ['moda.', '/ml.html', 'Moda em Dados'],
  ['jogo.', '/', 'Motion Duel'],
  ['evasao.', '/', 'Observatório da Evasão'],
]

async function verify([prefix, path, expected]) {
  const url = 'https://' + prefix + site + path
  const pdf = path.endsWith('.pdf')
  for (let attempt = 1; attempt <= 3; ++attempt) {
    const start = performance.now()
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' })
      const first = Math.round(performance.now() - start)
      assert.equal(response.status, 200)
      assert.ok(response.headers.get('content-type')?.startsWith(pdf ? 'application/pdf' : 'text/html'), 'tipo inesperado')
      const data = Buffer.from(await response.arrayBuffer())
      const content = pdf ? data.subarray(0, 5).toString() : data.toString('utf8')
      assert.ok(typeof expected === 'string' ? content.includes(expected) : expected.test(content), 'conteúdo divergente')
      const total = Math.round(performance.now() - start)
      return [url, 'OK', first, total, attempt]
    } catch (error) {
      console.warn(url, attempt, error.message)
      if (attempt < 3) await wait(5000 * attempt)
    }
  }
  process.exitCode = 1
  return [url, 'Falha', '-', '-', 3]
}

async function verifyBrowser(browser, url, check, options = {}, columns = 1) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const context = await browser.newContext({ locale: 'pt-BR', serviceWorkers: 'block', ...options })
    try {
      const elapsed = await check(await context.newPage(), url)
      return [url, 'OK', ...[elapsed].flat(), attempt]
    } catch {
      // Nunca imprimir mensagens do navegador ou o conteúdo lido.
      console.warn('Falha de navegação em', url, 'tentativa', attempt)
    } finally {
      await context.close()
    }
    if (attempt < 3) await wait(5000 * attempt)
  }
  process.exitCode = 1
  return [url, 'Falha', ...Array(columns).fill('-'), 3]
}

const results = await Promise.all(pages.map(verify))
const browser = await launchChrome()
let rendered, estimate
try {
  rendered = await Promise.all(['/', '/login'].map(path => verifyBrowser(browser, 'https://focai.' + site + path, checkLogin)))
  estimate = await verifyBrowser(browser, 'https://habitaai.' + site + '/tools/sip.html', checkEstimate, {
    viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
  }, 2)
} finally {
  await browser.close()
}
const report = [
  '| Endereço | Estado | Cabeçalhos (ms) | Transferência total (ms) | Tentativa |',
  '| --- | --- | ---: | ---: | ---: |',
  ...results.map(row => '| ' + row.join(' | ') + ' |'),
  '',
  '| Entrada no Chrome | Login exibido | Tempo até o botão Google (ms) | Tentativa |',
  '| --- | --- | ---: | ---: |',
  ...rendered.map(row => '| ' + row.join(' | ') + ' |'),
  '',
  '| HabitaAI no Chrome | Validação e cálculo | Formulário pronto (ms) | Do toque ao resultado (ms) | Tentativa |',
  '| --- | --- | ---: | ---: | ---: |',
  '| ' + estimate.join(' | ') + ' |',
].join('\n') + '\n'
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report)
