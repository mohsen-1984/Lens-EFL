#!/usr/bin/env node
/**
 * Sweep the site's pages in headless Chrome from file://: at widths from 1600 to 320 px, at the top and in the middle
 * of the page, in the light and the dark theme, run the navigation chrome's own self-checks (NavChrome.checks():
 * brand-row fits, menu inside the viewport, page not wider than the viewport, Home first …) and fail on any ✗ or page
 * error. Requests to Google Fonts may fail without a network; they are not page errors.
 *
 *   node tools/headless-site.js [--shots dir]   (--shots: a PNG of every page, width and theme, at the top)
 * Needs google-chrome (or CHROME=path) and Node 22+.
 */
'use strict';
const path = require('path'), fs = require('fs');
const { open, sleep } = require('./cdp.js');
const root = path.join(__dirname, '..');
// the home page, a lesson of each series, a handbook's page, a foundations section, the longest appendix
const PAGES = ['index.html', '404.html', 'read.html?u=G-L01', 'read.html?u=P-L05', 'read.html?u=G02', 'read.html?u=G01-S05', 'read.html?u=G05-APX-C'];
const nameOf = p => p.replace(/\.html/, '').replace(/\?u=/, '-');
const shotsAt = process.argv.indexOf('--shots'), SHOTS = shotsAt > 0 ? path.resolve(process.argv[shotsAt + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const WIDTHS = [1600, 1280, 1024, 900, 768, 640, 560, 480, 414, 390, 360, 320];

async function main() {
  let failed = 0;
  for (const p of PAGES) {
    const page = await open('file://' + path.join(root, p), { label: 'lens-site' });
    try {
      if (!await page.until('!!(window.NavChrome && document.querySelector("#siteNav .navlink"))', 30000)) throw new Error(p + ': the chrome did not start');
      for (const theme of ['light', 'dark']) {
        await page.evaluate(`document.documentElement.setAttribute('data-theme', '${theme}'); true`);
        for (const w of WIDTHS) {
          await page.send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
          await sleep(250);
          for (const where of ['top', 'middle']) {
            await page.evaluate(where === 'top' ? 'scrollTo(0, 0); true' : 'scrollTo(0, (document.documentElement.scrollHeight - innerHeight) / 2); true');
            await sleep(150);
            if (SHOTS && where === 'top' && [1280, 768, 390].includes(w)) {
              const r = await page.send('Page.captureScreenshot', { format: 'png' });
              fs.writeFileSync(path.join(SHOTS, nameOf(p) + '-' + w + '-' + theme + '.png'), Buffer.from(r.result.data, 'base64'));
            }
            const bad = await page.evaluate('NavChrome.checks().filter(c => c.ok === false).map(c => c.name)');
            const st = await page.evaluate('NavChrome.state()');
            if (bad.length) { failed++; console.log('FAIL ' + p + ' ' + theme + ' ' + w + 'px ' + where + ': ' + bad.join('; ')); }
            else if (theme === 'light' && where === 'top') console.log('ok   ' + p + ' ' + w + 'px · nav ' + st.nav + ' · steps ' + (st.steps.slice(-1)[0] || '—'));
          }
        }
      }
      // Home and the brand go to the very top
      await page.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
      for (const sel of p === '404.html' ? [] : p === 'index.html' ? ['#brand', '#siteNav .navlink'] : ['#siteNav .navlink']) {
        await page.evaluate('scrollTo(0, document.documentElement.scrollHeight); true'); await sleep(200);
        await page.evaluate(`document.querySelector('${sel}').click(); true`);
        await page.until('scrollY === 0', 5000);      // a long page scrolls longer
        const y = await page.evaluate('Math.round(scrollY)');
        if (y !== 0) { failed++; console.log('FAIL ' + p + ': ' + sel + ' ends at scrollY ' + y + ', not 0'); }
      }
      const errs = page.errors.filter(e => !/fonts\.(googleapis|gstatic)\.com|ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED|ERR_TUNNEL|net::ERR_/.test(e));
      if (errs.length) { failed++; console.log('page errors in ' + p + ':\n  ' + errs.join('\n  ')); }
    } finally { page.close(); }
  }
  failed += await everyUnit();
  console.log(failed ? failed + ' failed' : 'all site checks pass');
  return failed ? 1 : 0;
}

/** Every page of the reader on a phone: it opens with its heading, its spy sections and no error, no wider than the
    screen, and "next" walks from each series' first page to its last. Then the header's links, a deep link, print. */
async function everyUnit() {
  const { EFL, EFLHtml, reg } = require('./load.js');
  let bad = 0, n = 0; const fail = t => { bad++; console.log('FAIL ' + t); };
  const url = u => 'file://' + path.join(root, 'read.html') + '?u=' + u;
  const page = await open(url('G01'), { label: 'lens-reader' });
  const go = async u => {
    await page.send('Page.navigate', { url: url(u) });
    const here = JSON.stringify('?u=' + u.split('#')[0]);
    if (!await page.until('location.search === ' + here + ' && document.readyState === "complete" && !!window.NavChrome', 20000)) fail(u + ' did not open');
  };
  try {
    await page.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: true });
    for (const s of reg.catalog) {
      const order = s.handbooks.flatMap(h => [h.id].concat(EFLHtml.list(EFL.files, h.id).map(u => u.dom)));
      for (let i = 0; i < order.length; i++) {
        await go(order[i]); n++;
        const r = await page.evaluate(`({ h1: document.querySelectorAll('main h1').length, wide: document.documentElement.scrollWidth - innerWidth,
          nav: NavChrome.checks().filter(c => c.ok === false).map(c => c.name),
          next: (document.querySelector('.turn .next') || { search: '' }).search, prev: (document.querySelector('.turn .prev') || { search: '' }).search })`);
        const q = k => order[k] ? '?u=' + order[k] : '';
        if (r.h1 !== 1) fail(order[i] + ': ' + r.h1 + ' h1');
        if (r.wide > 1) fail(order[i] + ': ' + r.wide + 'px wider than the screen');
        if (r.nav.length) fail(order[i] + ': ' + r.nav.join('; '));
        if (r.next !== q(i + 1) || r.prev !== q(i - 1)) fail(order[i] + ': previous ' + r.prev + ', next ' + r.next);
      }
    }
    await page.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await go('G-L01#G-L01-5'); await page.until('document.querySelector(".navlink.is-active").dataset.spy === "G-L01-5"', 4000);
    if (await page.evaluate('document.querySelector(".navlink.is-active").dataset.spy') !== 'G-L01-5') fail('a link to section 1.5 does not open there');
    if (!/index\.html$/.test(await page.evaluate('document.getElementById("brand").href'))) fail('the brand does not lead home from the reader');
    await go('G99'); // unknown: a message and a way home
    if (!await page.evaluate('!!document.querySelector("main h1 + p a[href^=index]")')) fail('an unknown page has no way home');
    if (SHOTS) for (const u of ['G-L01', 'P-L05']) {
      await go(u);
      const r = await page.send('Page.printToPDF', { preferCSSPageSize: false, paperWidth: 8.27, paperHeight: 11.69, printBackground: false });
      fs.writeFileSync(path.join(SHOTS, 'print-' + u + '.pdf'), Buffer.from(r.result.data, 'base64'));
    }
    // the text size: A+ makes the lesson's text larger, and the next page keeps it; A− at the smallest step is off
    await go('G-L03');
    const fs0 = () => page.evaluate('parseFloat(getComputedStyle(document.querySelector("section.doc.text p")).fontSize)');
    const before = await fs0();
    await page.evaluate('document.getElementById("larger").click(); document.getElementById("larger").click(); true');
    const bigger = await fs0();
    await go('G-L04');
    const kept = await fs0();
    await page.evaluate('for (let i = 0; i < 9; i++) document.getElementById("smaller").click(); true');
    const off = await page.evaluate('document.getElementById("smaller").disabled');
    await page.evaluate('localStorage.removeItem("lens.textSize"); true');
    if (!(bigger > before * 1.15 && Math.abs(kept - bigger) < .5 && off)) fail('the text size: ' + JSON.stringify({ before, bigger, kept, off }));
    if (!await page.evaluate('/^mailto:.*G-L04/.test(decodeURIComponent(document.querySelector(".report a").href))')) fail('the report link does not name the page');

    // the rail: beside the text on a wide screen, in the drawer on a phone; the partner and the next step
    await go('G-L08');
    const look = () => page.evaluate(`({ side: !!document.querySelector('main > .rail').getClientRects().length, drawer: getComputedStyle(document.getElementById('drawerPath')).display !== 'none',
      here: document.querySelectorAll('main > .rail .is-here').length, mate: document.querySelector('.partner a').search, step: document.querySelector('.step-next').search })`);
    const wide = await look();
    await page.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 800, deviceScaleFactor: 1, mobile: true }); await sleep(300);
    const phone = await look();
    if (!wide.side || wide.drawer || phone.side || !phone.drawer || wide.here !== 1) fail('the rail is not in its place: ' + JSON.stringify([wide, phone]));
    if (wide.mate !== '?u=P-L08' || wide.step !== '?u=P-L08') fail('lesson 8 does not lead to its partner: ' + JSON.stringify(wide));
    await page.evaluate('NavChrome.drawer.open(); document.querySelector("#drawerPath > details").open = true; true'); await sleep(500);
    if (SHOTS) fs.writeFileSync(path.join(SHOTS, 'read-drawer-390.png'), Buffer.from((await page.send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'));
    const errs = page.errors.filter(e => !/net::ERR_/.test(e));
    if (errs.length) fail('page errors in the reader:\n  ' + errs.slice(0, 5).join('\n  '));
  } finally { page.close(); }
  if (!bad) console.log('ok   read.html: ' + n + ' pages at 360px, in order, with previous and next');
  return bad;
}

main().then(code => process.exit(code), e => { console.error(e.message); process.exit(1); });
