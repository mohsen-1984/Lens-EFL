#!/usr/bin/env node
/**
 * Build the downloads: for each of the ten handbooks its Markdown (out/, as it is), its PDF and its DOCX, made by
 * Kelk's own page in headless Chrome — the same path as a person pressing Export in Kelk, so the DOCX carries its
 * fonts (Kelk's Settings → Fonts → Embed) and the PDF its own. Kelk's defaults stay, except the font (Sahel, D-046)
 * and the header and footer:
 * Kelk's custom mode with EFLRender.pageFrame (designed tables and the cover section are on by default).
 *
 *   node tools/downloads.js --kelk <unpacked Kelk folder> [--out dist]
 *
 * Kelk is pinned in tools/kelk.json; .github/workflows/downloads.yml fetches and checks it. Needs google-chrome
 * (or CHROME=path) and Node 22+. Writes <out>/<handbook>.{md,pdf,docx}; the zips are made by the workflow.
 */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const { EFL, EFLRender, reg, root } = require('./load.js');
const { open, sleep } = require('./cdp.js');

const arg = name => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : null; };
const kelk = arg('kelk'), outDir = path.resolve(arg('out') || 'dist');
if (!kelk || !fs.existsSync(path.join(kelk, 'index.html'))) { console.error('--kelk <folder with Kelk\'s index.html> is needed'); process.exit(2); }
const pin = JSON.parse(fs.readFileSync(path.join(__dirname, 'kelk.json'), 'utf8'));

const handbooks = (reg.catalog || []).flatMap(s => s.handbooks || []).filter(h => h.out);
fs.mkdirSync(outDir, { recursive: true });

async function main() {
  const page = await open('file://' + path.resolve(kelk, 'index.html'), { label: 'lens-kelk' });
  try {
    // Kelk opens its own sample document first; wait for it, then for the page to settle
    if (!await page.until('!!(window.Kelk && Kelk.exporter && Kelk.editor && Kelk.store && Kelk.editor.value().length > 0)', 60000)) throw new Error('Kelk did not start');
    await sleep(1500);
    // the app's version (from 3.13.0 the library has its own, BuilderBase.version)
    const version = await page.evaluate('(window.Kelk && Kelk.config && Kelk.config.version) || (window.BuilderBase && BuilderBase.version) || ""');
    if (version !== pin.version) throw new Error('Kelk says ' + version + ', tools/kelk.json pins ' + pin.version);
    const chrome = await page.evaluate('navigator.userAgent.match(/Chrome\\/[\\d.]+/)[0]');
    console.log('Kelk ' + version + ' · ' + chrome);

    // catch Kelk's file instead of letting the browser save it; record its messages
    await page.evaluate(`(() => {
      window.__lens = { file: null, toasts: [] };
      Kelk.ui.download = function (blob) {
        const r = new FileReader();
        r.onload = function () { window.__lens.file = { size: blob.size, data: String(r.result).split(',')[1] }; };
        r.readAsDataURL(blob);
      };
      Kelk.ui.toast = function (m, kind) { window.__lens.toasts.push({ kind: kind || '', text: String(m) }); };
      Kelk.store.set('headerFooter.mode', 'custom');
      Kelk.store.set('fonts.bidi', 'Sahel');          // D-046; Latin from Sahel itself, embedded in the DOCX
      Kelk.store.set('fonts.latin', '');
      Kelk.store.set('fonts.embed', true);
      return true; })()`);

    let failed = 0;
    for (const hb of handbooks) {
      const stem = hb.out.replace(/\.md$/, ''), md = fs.readFileSync(path.join(root, 'out', hb.out), 'utf8');
      const frame = EFLRender.pageFrame(EFL.files, hb.id);
      fs.writeFileSync(path.join(outDir, stem + '.md'), md);
      await page.evaluate(`(() => {
        Kelk.store.set('headerFooter.header', ${JSON.stringify(frame.header)});
        Kelk.store.set('headerFooter.footer', ${JSON.stringify(frame.footer)});
        Kelk.editor.set(${JSON.stringify(md)}, ${JSON.stringify(stem)});
        return Kelk.editor.value().length; })()`);
      for (const kind of ['pdf', 'docx']) {
        const t0 = Date.now();
        await page.evaluate(`window.__lens.file = null; window.__lens.toasts = []; Kelk.exporter.run('${kind}', null); true`);
        const done = await page.until('!!window.__lens.file || window.__lens.toasts.some(t => t.kind === "error")', 600000);
        const got = await page.evaluate('window.__lens.file');
        const toasts = await page.evaluate('window.__lens.toasts');
        const ok = done && got && got.size > 1000 && checkFile(kind, Buffer.from(got.data, 'base64'));
        if (ok) fs.writeFileSync(path.join(outDir, stem + '.' + kind), Buffer.from(got.data, 'base64'));
        else failed++;
        console.log((ok ? 'ok   ' : 'FAIL ') + stem + '.' + kind + (got ? ' ' + Math.round(got.size / 1024) + ' KB' : '') + ' ' +
          ((Date.now() - t0) / 1000).toFixed(1) + ' s' + (toasts.length ? ' · ' + toasts.map(t => t.text).join(' | ') : ''));
      }
    }
    failed += coverOnOnePage();
    if (page.errors.length) { console.log('page errors:\n  ' + page.errors.join('\n  ')); failed++; }
    return failed ? 1 : 0;
  } finally { page.close(); }
}

/** Each PDF's cover keeps to its first page (C.COV.04): the cover's last line — the contact address — is on page 1 and
    not on page 2. Needs pdftotext (poppler-utils); skipped with a note where it is missing. */
function coverOnOnePage() {
  const mail = EFL.files.C00.cover.contact.email, text = (f, n) => cp.execFileSync('pdftotext', ['-f', n, '-l', n, f, '-'], { encoding: 'utf8' });
  try { cp.execFileSync('pdftotext', ['-v'], { stdio: 'ignore' }); } catch (e) { console.log('note: no pdftotext, the one-page cover check is skipped'); return 0; }
  let bad = 0;
  for (const hb of handbooks) {
    const f = path.join(outDir, hb.out.replace(/\.md$/, '.pdf'));
    if (!fs.existsSync(f)) continue;
    const ok = text(f, '1').includes(mail) && !text(f, '2').includes(mail);
    if (!ok) { console.log('FAIL ' + path.basename(f) + ': the cover runs past its first page'); bad++; }
  }
  if (!bad) console.log('ok   every cover keeps to one page');
  return bad;
}

/** The file is what it says it is: a PDF's header; a DOCX's zip with the document and Kelk's embedded fonts. */
function checkFile(kind, buf) {
  if (kind === 'pdf') return buf.slice(0, 5).toString() === '%PDF-';
  const names = buf.toString('latin1');
  return buf.slice(0, 2).toString() === 'PK' && names.includes('word/document.xml') && names.includes('word/fonts/');
}

main().then(code => process.exit(code), e => { console.error(e.message); process.exit(1); });
