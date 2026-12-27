// Sem credenciais, formulários, armazenamento de dados dos visitantes ou serviços de terceiros.
import assert from 'node:assert/strict'
import { setTimeout as wait } from 'node:timers/promises'
import { appendFileSync } from 'node:fs'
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

async function verifyBrowser(browser, path) {
  const url = 'https://focai.' + site + path
  for (let attempt = 1; attempt <= 3; attempt++) {
    const context = await browser.newContext({ locale: 'pt-BR', serviceWorkers: 'block' })
    try {
      const elapsed = await checkLogin(await context.newPage(), url)
      return [url, 'OK', elapsed, attempt]
    } catch {
      // Nunca imprimir mensagens do navegador ou o conteúdo lido.
      console.warn('Login não confirmado em', url, 'tentativa', attempt)
    } finally {
      await context.close()
    }
    if (attempt < 3) await wait(5000 * attempt)
  }
  process.exitCode = 1
  return [url, 'Falha', '-', 3]
}

const results = await Promise.all(pages.map(verify))
const browser = await launchChrome()
let rendered
try {
  rendered = await Promise.all(['/', '/login'].map(path => verifyBrowser(browser, path)))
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
].join('\n') + '\n'
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report)
