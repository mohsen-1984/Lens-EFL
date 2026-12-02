#!/usr/bin/env node
/**
 * Open build.html in headless Chrome from file:// and check that the page renders every ready file exactly as
 * out/ holds it, and that its checker agrees with tools/check.js. Fails on any page error.
 *
 *   node tools/headless-build.js
 * Needs google-chrome (or CHROME=path) and Node 22+ (global WebSocket).
 */
'use strict';
const cp = require('child_process'), fs = require('fs'), path = require('path'), http = require('http');
const root = path.join(__dirname, '..');
const port = 9700 + Math.floor(Math.random() * 500);
const chrome = cp.spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu',
  '--disable-dev-shm-usage', '--no-first-run', '--allow-file-access-from-files', '--remote-debugging-port=' + port,
  '--user-data-dir=/tmp/lens-build-' + port, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
chrome.on('error', e => { console.error('cannot start Chrome:', e.message); process.exit(1); });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const getJson = u => new Promise((res, rej) => http.get(u, r => {
  let s = ''; r.on('data', d => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(e); } });
}).on('error', rej));

async function main() {
  let targets;
  for (let i = 0; i < 50 && !targets; i++) { await sleep(200); targets = await getJson('http://127.0.0.1:' + port + '/json').catch(() => null); }
  const page = targets && targets.find(t => t.type === 'page');
  if (!page) throw new Error('no Chrome page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const wait = {}, errors = [];
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; }
    if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception
      ? d.params.exceptionDetails.exception.description : d.params.exceptionDetails.text);
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') errors.push(d.params.entry.text + ' ' + (d.params.entry.url || ''));
  };
  const send = (method, params) => new Promise(res => { const n = ++id; wait[n] = res; ws.send(JSON.stringify({ id: n, method, params })); });
  const evaluate = async expr => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.text + ' in: ' + expr.slice(0, 80));
    return r.result.result.value;
  };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  await send('Page.navigate', { url: 'file://' + path.join(root, 'build.html') });

  // the page loads the data files one after another, then fills the file list
  let ready = false;
  for (let i = 0; i < 150 && !ready; i++) {
    await sleep(200);
    ready = await evaluate("!!(window.EFL && EFL.registry && EFL.registry.files && EFL.registry.files.filter(f => f.status === 'ready').every(f => f.loaded)" +
      " && document.querySelectorAll('#files button.file:not([disabled])').length)").catch(() => false);
  }
  if (!ready) throw new Error('build.html did not finish loading its data');

  const rendered = await evaluate("EFL.registry.files.filter(f => f.status === 'ready' && f.loaded && f.out)" +
    ".map(f => ({ out: f.out, md: EFLRender.render(EFL.files, f).md }))");
  let bad = 0;
  for (const r of rendered) {
    const want = fs.readFileSync(path.join(root, 'out', r.out), 'utf8');
    if (r.md !== want) { console.log('differs from out/:', r.out); bad++; }
  }
  const counts = await evaluate("(() => { const R = EFLCheck.run(EFL.files, (f, e) => EFLRender.render(f, e)); const c = {};" +
    " R.issues.forEach(i => { c[i.sev] = (c[i.sev] || 0) + 1; }); return c; })()");
  const serious = Object.keys(counts).filter(k => k !== 'info').reduce((n, k) => n + counts[k], 0);
  console.log('build.html: ' + rendered.length + ' files rendered, ' + bad + ' differ; checker ' + JSON.stringify(counts));
  if (errors.length) console.log('page errors:\n  ' + errors.join('\n  '));
  ws.close();
  return bad || serious || errors.length ? 1 : 0;
}

main().then(code => { chrome.kill(); process.exit(code); },
  e => { console.error(e.message); chrome.kill(); process.exit(1); });
