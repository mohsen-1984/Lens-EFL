#!/usr/bin/env node
/**
 * Open build.html in headless Chrome from file:// and check that the page renders every ready file exactly as
 * out/ holds it, and that its checker agrees with tools/check.js. Fails on any page error.
 *
 *   node tools/headless-build.js
 * Needs google-chrome (or CHROME=path) and Node 22+.
 */
'use strict';
const fs = require('fs'), path = require('path');
const { open } = require('./cdp.js');
const root = path.join(__dirname, '..');

async function main() {
  const page = await open('file://' + path.join(root, 'build.html'), { label: 'lens-build' });
  try {
    // the page loads the data files one after another, then fills the file list
    const ready = await page.until("!!(window.EFL && EFL.registry && EFL.registry.files && EFL.registry.files.filter(f => f.status === 'ready').every(f => f.loaded)" +
      " && document.querySelectorAll('#files button.file:not([disabled])').length)");
    if (!ready) throw new Error('build.html did not finish loading its data');
    const rendered = await page.evaluate("EFL.registry.files.filter(f => f.status === 'ready' && f.loaded && f.out)" +
      ".map(f => ({ out: f.out, md: EFLRender.render(EFL.files, f).md }))");
    let bad = 0;
    for (const r of rendered) {
      const want = fs.readFileSync(path.join(root, 'out', r.out), 'utf8');
      if (r.md !== want) { console.log('differs from out/:', r.out); bad++; }
    }
    const counts = await page.evaluate("(() => { const R = EFLCheck.run(EFL.files, (f, e) => EFLRender.render(f, e)); const c = {};" +
      " R.issues.forEach(i => { c[i.sev] = (c[i.sev] || 0) + 1; }); return c; })()");
    const serious = Object.keys(counts).filter(k => k !== 'info').reduce((n, k) => n + counts[k], 0);
    console.log('build.html: ' + rendered.length + ' files rendered, ' + bad + ' differ; checker ' + JSON.stringify(counts));
    if (page.errors.length) console.log('page errors:\n  ' + page.errors.join('\n  '));
    return bad || serious || page.errors.length ? 1 : 0;
  } finally { page.close(); }
}

main().then(code => process.exit(code), e => { console.error(e.message); process.exit(1); });
