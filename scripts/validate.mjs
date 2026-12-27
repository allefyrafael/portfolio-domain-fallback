import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.pdf': 'application/pdf' };
const server = createServer(async (request, response) => {
  const name = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(/^\//, '') || 'index.html';
  const path = resolve(root, name);
  if (!path.startsWith(root + '\\') && path !== root) { response.writeHead(403).end(); return; }
  try {
    const data = await readFile(path);
    response.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream' });
    response.end(data);
  } catch { response.writeHead(404).end(); }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const target = process.env.TARGET_URL || `http://127.0.0.1:${port}/`;
const label = process.env.TARGET_URL ? 'public' : 'local';
const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
await mkdir(resolve(root, 'test-artifacts'), { recursive: true });
try {
  for (const width of [320, 390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: width < 500 ? 740 : 900 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    const response = await page.goto(target, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator('article.project').count(), 5);
    assert.equal(await page.locator('article.project a').count(), 4);
    const dimensions = await page.evaluate(() => ({ width: innerWidth, pageWidth: document.documentElement.scrollWidth, cards: [...document.querySelectorAll('article.project')].map((card) => ({ left: card.getBoundingClientRect().left, right: card.getBoundingClientRect().right })) }));
    assert.ok(dimensions.pageWidth <= dimensions.width, `horizontal overflow at ${width}: ${JSON.stringify(dimensions)}`);
    for (const card of dimensions.cards) assert.ok(card.left >= 0 && card.right <= width + 1, `card outside viewport at ${width}`);
    await page.locator('[data-lang="en"]').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.equal(await page.locator('#work-title').textContent(), 'Projects to explore');
    await page.locator('[data-lang="es"]').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'es');
    assert.equal(await page.locator('#work-title').textContent(), 'Proyectos para explorar');
    await page.locator('[data-lang="pt"]').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'pt-BR');
    assert.deepEqual(errors, []);
    await page.screenshot({ path: resolve(root, 'test-artifacts', `${label}-${width}.png`), fullPage: true });
    if (width === 390) {
      const timing = await page.evaluate(() => {
        const entry = performance.getEntriesByType('navigation')[0];
        return { responseEnd: Math.round(entry.responseEnd), domReady: Math.round(entry.domContentLoadedEventEnd), load: Math.round(entry.loadEventEnd) };
      });
      console.log(`${label} 390px navigation sample (ms): ${JSON.stringify(timing)}`);
    }
    console.log(`${width}px: HTML, links, idiomas, largura e console OK`);
    await page.close();
  }
  for (const file of ['styles.css', 'site.js', 'portrait.webp', 'Allefy-Rafael-CV.pdf']) {
    const result = await fetch(new URL(file, target));
    assert.equal(result.status, 200, file);
  }
  for (const url of ['https://allefyrafael.github.io/MotionDuel-pages/', 'https://allefyrafael.github.io/analise_evasao_zero/', 'https://allefyrafael.github.io/HabitaAI/', 'https://allefyrafael.github.io/VisualizacaoDeDadosModa/']) {
    const result = await fetch(url);
    assert.equal(result.status, 200, url);
  }
  console.log(`Arquivos ${label} e quatro destinos públicos: HTTP 200`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
