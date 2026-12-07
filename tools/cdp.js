// A small Chrome DevTools Protocol client for the headless tools: start Chrome, open a page, evaluate in it.
// Needs google-chrome (or CHROME=path) and Node 22+ (global WebSocket).
'use strict';
const cp = require('child_process'), http = require('http');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const getJson = u => new Promise((res, rej) => http.get(u, r => {
  let s = ''; r.on('data', d => s += d); r.on('end', () => { try { res(JSON.parse(s)); } catch (e) { rej(e); } });
}).on('error', rej));

async function open(url, { label = 'lens' } = {}) {
  const port = 9300 + Math.floor(Math.random() * 600);
  const chrome = cp.spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu',
    '--disable-dev-shm-usage', '--no-first-run', '--allow-file-access-from-files', '--remote-debugging-port=' + port,
    '--user-data-dir=/tmp/' + label + '-' + port, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const started = new Promise((_, rej) => chrome.on('error', e => rej(new Error('cannot start Chrome: ' + e.message))));
  let targets;
  for (let i = 0; i < 150 && !targets; i++) { await Promise.race([sleep(200), started]); targets = await getJson('http://127.0.0.1:' + port + '/json').catch(() => null); }
  const page = targets && targets.find(t => t.type === 'page');
  if (!page) { chrome.kill(); throw new Error('no Chrome page'); }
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
  const evaluate = async (expr, timeoutMs) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true, timeout: timeoutMs });
    if (r.error) throw new Error(r.error.message);
    if (r.result.exceptionDetails) {
      const x = r.result.exceptionDetails;
      throw new Error((x.exception && x.exception.description) || x.text);
    }
    return r.result.result.value;
  };
  const until = async (expr, ms = 30000) => {
    for (const end = Date.now() + ms; Date.now() < end; await sleep(200)) if (await evaluate(expr).catch(() => false)) return true;
    return false;
  };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  await send('Page.navigate', { url });
  return { send, evaluate, until, errors, close: () => { try { ws.close(); } catch (e) { /* closed */ } chrome.kill(); } };
}

module.exports = { open, sleep };
