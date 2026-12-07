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
const PAGES = ['index.html'];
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
              fs.writeFileSync(path.join(SHOTS, p.replace(/\.html$/, '') + '-' + w + '-' + theme + '.png'), Buffer.from(r.result.data, 'base64'));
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
      for (const sel of ['#brand', '#siteNav .navlink']) {
        await page.evaluate('scrollTo(0, document.documentElement.scrollHeight); true'); await sleep(200);
        await page.evaluate(`document.querySelector('${sel}').click(); true`);
        await sleep(1500);
        const y = await page.evaluate('Math.round(scrollY)');
        if (y !== 0) { failed++; console.log('FAIL ' + p + ': ' + sel + ' ends at scrollY ' + y + ', not 0'); }
      }
      const errs = page.errors.filter(e => !/fonts\.(googleapis|gstatic)\.com|ERR_NAME_NOT_RESOLVED|ERR_INTERNET_DISCONNECTED|ERR_TUNNEL|net::ERR_/.test(e));
      if (errs.length) { failed++; console.log('page errors in ' + p + ':\n  ' + errs.join('\n  ')); }
    } finally { page.close(); }
  }
  console.log(failed ? failed + ' failed' : 'all site checks pass');
  return failed ? 1 : 0;
}

main().then(code => process.exit(code), e => { console.error(e.message); process.exit(1); });
