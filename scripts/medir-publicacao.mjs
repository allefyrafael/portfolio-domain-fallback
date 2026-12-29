// Ensaio manual da página pública. Não faz login e não envia medições ao site.
import { chromium } from "playwright-core"
import assert from "node:assert/strict"
import { mkdir } from "node:fs/promises"

const origin = new URL(process.argv[2] ?? "https://allefyrafael.codes/")
assert.ok(origin.href === "https://allefyrafael.codes/" ||
  /^http:\/\/(localhost|127\.0\.0\.1):\d+\/$/.test(origin.href), "Use o domínio público ou uma prévia local")
const profile = { latency: 80, downloadThroughput: 1400000, uploadThroughput: 600000 }
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" })
const result = { chrome: browser.version(), network: profile, cpu: 2, home: [], projects: [] }

async function device(width, callback) {
  const context = await browser.newContext({
    viewport: { width, height: 844 }, isMobile: true, hasTouch: true,
    locale: "pt-BR", serviceWorkers: "block",
  })
  try {
    const page = await context.newPage()
    page.setDefaultTimeout(25000)
    const cdp = await context.newCDPSession(page)
    await cdp.send("Network.enable")
    await cdp.send("Network.emulateNetworkConditions", { ...profile, offline: false, connectionType: "cellular4g" })
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: result.cpu })
    let errors = 0, videos = 0
    page.on("pageerror", () => errors++)
    page.on("response", r => { if (r.status() >= 400) errors++ })
    page.on("request", r => { if (/\.(mp4|webm)$/i.test(new URL(r.url()).pathname)) videos++ })
    await callback(page)
    assert.equal(errors, 0, "Erro de JavaScript ou resposta de erro HTTP")
    assert.equal(videos, 0, "Download de vídeo sem reprodução")
  } finally {
    await context.close()
  }
}

async function home(page, sample) {
  await page.addInitScript(() => {
    let start = -Infinity, last = -Infinity, sum = 0
    window.vitals = { lcp: 0, cls: 0 }
    new PerformanceObserver(list => {
      for (const e of list.getEntries()) window.vitals.lcp = e.startTime
    }).observe({ type: "largest-contentful-paint", buffered: true })
    new PerformanceObserver(list => {
      for (const e of list.getEntries()) {
        if (e.hadRecentInput) continue
        if (e.startTime - last >= 1000 || e.startTime - start >= 5000) {
          sum = 0
          start = e.startTime
        }
        last = e.startTime
        sum += e.value
        window.vitals.cls = Math.max(window.vitals.cls, sum)
      }
    }).observe({ type: "layout-shift", buffered: true })
  })
  for (const cache of ["cold", "warm"]) {
    const response = cache === "cold" ? await page.goto(origin.href) : await page.reload()
    assert.equal(response.status(), 200)
    // Mesma janela de observação em todas as amostras, inclusive a recarga.
    await page.waitForTimeout(2100)
    const stats = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0]
      const resources = performance.getEntriesByType("resource")
      return {
        ttfbMs: Math.round(nav.responseStart), lcpMs: Math.round(window.vitals.lcp),
        cls: Number(window.vitals.cls.toFixed(4)), loadMs: Math.round(nav.loadEventEnd),
        bytes: nav.transferSize + resources.reduce((n, r) => n + r.transferSize, 0),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }
    })
    assert.ok(stats.lcpMs > 0 && stats.overflow <= 1, "Pintura ou largura da página inesperada")
    result.home.push({ sample, cache, width: 390, ...stats })
  }
}

async function projects(page, lang) {
  const url = new URL(lang === "pt" ? "/" : "/" + lang + "/", origin)
  assert.equal((await page.goto(url.href)).status(), 200)
  const tab = page.locator('[data-ui="aba-projetos"]')
  await page.locator("html.theme-technologies").waitFor({ state: "attached" })
  await page.evaluate(() => document.fonts.ready.then(() => true))
  await tab.evaluate(node => node.scrollIntoView({ block: "start", behavior: "instant" }))
  await tab.tap({ trial: true })
  await tab.evaluate(node => node.addEventListener("pointerdown", () => {
    window.projectTouch = performance.now()
  }, { once: true }))
  await tab.tap()
  await page.waitForFunction(() => {
    const cover = document.querySelector("#portfolio article img")
    const first = document.querySelector("#portfolio article h3")
    if (!window.projectTouch || !cover?.naturalWidth || !first) return false
    const rect = first.getBoundingClientRect()
    if (!rect.width || rect.bottom < 0 || rect.top >= innerHeight) return false
    const top = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
    return first.contains(top) && first.checkVisibility({ opacityProperty: true })
  })
  const stats = await page.evaluate(() => ({
    touchToCardMs: Math.round(performance.now() - window.projectTouch),
    count: document.querySelectorAll("#portfolio article").length,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }))
  assert.equal(stats.count, 5)
  assert.ok(stats.overflow <= 1)
  await page.locator("#portfolio article").first().screenshot({ path: "test-artifacts/cartao-" + lang + ".png" })
  result.projects.push({ lang, width: 360, ...stats })
}

try {
  await mkdir("test-artifacts", { recursive: true })
  for (let i = 1; i <= 3; i++) await device(390, page => home(page, i))
  for (const lang of ["pt", "en", "es"]) await device(360, page => projects(page, lang))
  console.log(JSON.stringify(result, null, 2))
} finally {
  await browser.close()
}
