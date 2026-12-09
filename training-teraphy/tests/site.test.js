// Run: node training-teraphy/tests/site.test.js
const { chromium } = require('playwright');
const path = require('path');
const assert = require('assert/strict');

const PAGE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const BASE = 'https://wa.me/523324932918?text=';
const SERVICES = [
  'Trauma y ortopedia', 'Pre y postcirugía', 'Lesiones deportivas', 'Geriatría',
  'Entrenamiento', 'Masajes terapéuticos', 'Nutrición', 'Nefrología',
];

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

test('buildWhatsAppUrl: service only', async (page) => {
  const url = await page.evaluate(() => window.TT.buildWhatsAppUrl('Lesiones deportivas'));
  assert.equal(url, BASE + encodeURIComponent('Hola Citlalli, quiero agendar una cita de Lesiones deportivas. Mi nombre es '));
});

test('buildWhatsAppUrl: accents, name and time encoded, no undefined', async (page) => {
  const url = await page.evaluate(() => window.TT.buildWhatsAppUrl('Geriatría', 'Ana López', 'Mañana temprano'));
  assert.ok(url.startsWith(BASE));
  const text = decodeURIComponent(url.slice(BASE.length));
  for (const s of ['Geriatría', 'Ana López', 'Mañana temprano']) assert.ok(text.includes(s), `missing ${s}`);
  assert.ok(!text.includes('undefined'));
  assert.ok(!/\s{2,}/.test(text.trim()), 'double spaces');
});

test('8 service buttons link to WhatsApp in a new tab', async (page) => {
  const links = await page.$$eval('#servicios [data-service]', (els) =>
    els.map((a) => ({ s: a.dataset.service, href: a.href, target: a.target, rel: a.rel })));
  assert.deepEqual(links.map((l) => l.s), SERVICES);
  for (const l of links) {
    assert.ok(l.href.startsWith(BASE), l.href);
    assert.ok(decodeURIComponent(l.href).includes(l.s));
    assert.equal(l.target, '_blank');
    assert.ok(l.rel.includes('noopener'));
  }
});

test('every WhatsApp link opens in a new tab with noopener', async (page) => {
  const bad = await page.$$eval('a[href^="https://wa.me"]', (els) =>
    els.filter((a) => a.target !== '_blank' || !a.rel.includes('noopener')).map((a) => a.outerHTML));
  assert.deepEqual(bad, []);
});

test('form with empty name opens WhatsApp without "undefined"', async (page) => {
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  await page.selectOption('#booking-form [name=service]', 'Nutrición');
  await page.click('#booking-form button[type=submit]');
  const opened = await page.evaluate(() => window.__opened);
  assert.equal(opened.length, 1);
  const text = decodeURIComponent(opened[0].slice(BASE.length));
  assert.ok(opened[0].startsWith(BASE));
  assert.ok(text.includes('Nutrición'));
  assert.ok(!text.includes('undefined'));
});

test('form with name and time includes both', async (page) => {
  await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  await page.fill('#booking-form [name=name]', 'Luis');
  await page.selectOption('#booking-form [name=service]', 'Pre y postcirugía');
  await page.fill('#booking-form [name=time]', 'Martes en la tarde');
  await page.click('#booking-form button[type=submit]');
  const text = decodeURIComponent((await page.evaluate(() => window.__opened[0])).slice(BASE.length));
  for (const s of ['Luis', 'Pre y postcirugía', 'Martes en la tarde']) assert.ok(text.includes(s), `missing ${s}`);
});

test('images load and have alt text', async (page) => {
  await page.waitForLoadState('load');
  const imgs = await page.$$eval('img', (els) => els.map((i) => ({ src: i.src, alt: i.getAttribute('alt'), w: i.naturalWidth })));
  assert.ok(imgs.length >= 2);
  for (const i of imgs) {
    assert.ok(i.w > 0, `broken ${i.src}`);
    assert.ok(i.alt !== null && i.alt.trim() !== '', `no alt ${i.src}`);
  }
});

test('360px phone: no horizontal scroll, floating WhatsApp visible', async (page) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.waitForTimeout(200);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(sw <= 360, `scrollWidth ${sw}`);
  assert.ok(await page.isVisible('.wa-float'));
});

(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  for (const t of tests) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    // Block external requests (fonts, map) so tests are offline-safe.
    await page.route(/^https?:/, (r) => r.abort());
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    try {
      await page.goto(PAGE);
      await t.fn(page);
      assert.deepEqual(errors, [], 'page errors');
      console.log('PASS', t.name);
    } catch (e) {
      failed++;
      console.log('FAIL', t.name, '\n   ', e.message.split('\n')[0]);
    }
    await page.close();
  }
  await browser.close();
  console.log(`\n${tests.length - failed}/${tests.length} passed`);
  process.exit(failed ? 1 : 0);
})();
