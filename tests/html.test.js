#!/usr/bin/env node
/**
 * The web reader's HTML (lib/Html.js) says what the Markdown says: for every handbook, one unit per catalog lesson in
 * order, every heading of the Markdown as a heading with a unique id, every table and prompt block present, no
 * Markdown left unconverted, and no cover or page break (those serve PDF/DOCX).
 *
 *   node tests/html.test.js
 */
'use strict';
const { EFL, EFLRender, EFLHtml, reg } = require('../tools/load.js');
let failed = 0;
const say = (ok, what) => { if (!ok) { failed++; console.log('FAIL ' + what); } return ok; };

// the Markdown's own blocks, outside fenced code
function blocks(md) {
  let inFence = false; const out = { headings: 0, tables: 0, prompts: 0 };
  md.split('\n').forEach((line, i, all) => {
    if (/^```/.test(line)) { if (!inFence && /^```prompt\s*$/.test(line)) out.prompts++; inFence = !inFence; return; }
    if (inFence) return;
    if (/^#{1,6} /.test(line)) out.headings++;
    if (/^\|/.test(line) && /^\|?\s*:?-{3,}/.test(all[i + 1] || '')) out.tables++;
  });
  return out;
}

// the text alone, without spaces, tags and the dashes of the headings: cutting it into English runs loses nothing
const letters = html => html.replace(/<h(\d)[\s\S]*?<\/h\1>/g, h => h.replace(/ — /g, '')).replace(/<[^>]*>/g, '').replace(/&#39;/g, "'").replace(/\s+/g, '');

(reg.catalog || []).forEach(s => (s.handbooks || []).forEach(hb => {
  const r = EFLHtml.handbook(EFL.files, hb.id);
  if (!say(r, hb.id + ': no HTML')) return;
  const body = EFLHtml.body(EFLRender.render(EFL.files, { id: hb.id, kind: 'handbook' }).md), md = body.slice(body.search(/^# .*$/m)).replace(/^# .*\n/, '');   // from the H1 on; the cover data stands for it
  const want = blocks(md), parts = [r.front].concat(r.units);
  const html = parts.map(p => (p.headingHtml ? '<h1>' + p.headingHtml + '</h1>' : '') + p.lead + p.parts.map(x => x.html).join('')).join('\n'), lessons = r.units.filter(u => u.type === 'lesson');
  const ids = parts.flatMap(p => p.sections.map(x => x.id));
  const text = html.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code>[\s\S]*?<\/code>/g, '').replace(/<[^>]*>/g, '');
  const ok = [
    say(JSON.stringify(lessons.map(u => u.id)) === JSON.stringify((hb.lessons || []).map(l => l.id)), hb.id + ': units are not the catalog lessons in order'),
    say(ids.length === want.headings, hb.id + ': ' + ids.length + ' headings, the Markdown has ' + want.headings),
    say(new Set(ids).size === ids.length, hb.id + ': heading ids repeat'),
    say((html.match(/<table>/g) || []).length === want.tables, hb.id + ': tables ' + (html.match(/<table>/g) || []).length + ' of ' + want.tables),
    say((html.match(/class="code code-prompt"/g) || []).length === want.prompts, hb.id + ': prompt blocks ' + (html.match(/class="code code-prompt"/g) || []).length + ' of ' + want.prompts),
    say(!/\*\*|\]\(|^#{1,6} /m.test(text), hb.id + ': Markdown left unconverted: ' + ((text.match(/.{0,30}(\*\*|\]\().{0,30}/) || [''])[0])),
    say(!/page-break-after/.test(html), hb.id + ': the cover or page break reached the HTML'),
    say(r.units.every(u => u.sections[0].id === EFLHtml.domId(u.id) && u.sections[0].level === 1 && u.heading.fa), hb.id + ': a unit does not open with its heading'),
    say(r.units.map(u => u.dom).join() === EFLHtml.list(EFL.files, hb.id).map(u => u.dom).join(), hb.id + ': list and units differ'),
    say(letters(html) === letters(marked.parse(md)), hb.id + ': the text differs from the Markdown')
  ].every(Boolean);
  if (ok) console.log('ok   ' + hb.id + ': ' + lessons.length + ' lessons, ' + (r.units.length - lessons.length) + ' other units, ' + ids.length + ' headings, ' + want.tables + ' tables, ' + want.prompts + ' prompts');
}));

// the checks fire: a unit missing from the catalog is caught
const broken = Object.assign({}, EFL.files);
try {
  const saved = EFL.registry.catalog[0].handbooks[1].lessons;
  EFL.registry.catalog[0].handbooks[1].lessons = saved.slice(1);
  let threw = false; try { EFLHtml.handbook(broken, 'G02'); } catch (e) { threw = /not in the catalog/.test(e.message); }
  say(threw, 'a lesson missing from the catalog is not caught');
  EFL.registry.catalog[0].handbooks[1].lessons = saved;
} catch (e) { say(false, 'the broken case could not run: ' + e.message); }

// direction: English runs
const page = md => { // one line of Markdown through the same engine: a one-section handbook
  const R = global.EFLRender, saved = R.render, files = { G01: { id: 'G01', kind: 'handbook', units: [{ type: 'section', id: 'G01.S01' }] } };
  R.render = () => ({ md: '# x\n\n## y\n\n' + md });
  try { return EFLHtml.page(files, 'G01', 'G01-S01').lead.trim(); } finally { R.render = saved; }
};
const E = s => '<span class="en" lang="en" dir="ltr">' + s + '</span>';
[
  ['*name*, *five* و *home* صدا', '<p>' + E('<em>name</em>, <em>five</em>') + ' و ' + E('<em>home</em>') + ' صدا</p>', 'commas stay inside a run'],
  ['بازنویسی **TEE**-cher، نه ✗ **TEECH**-er.', '<p>بازنویسی ' + E('<strong>TEE</strong>-cher') + '، نه ✗ ' + E('<strong>TEECH</strong>-er') + '.</p>', 'a respelling is one run'],
  ['___ cold today. *(دو جای خالی)*', '<p>' + E('___ cold today.') + ' <em>(دو جای خالی)</em></p>', 'a sentence keeps its blank and its stop'],
  ['we ← are', '<p>' + E('we') + ' ← ' + E('are') + '</p>', 'a Persian arrow reads from the right'],
  ['سطح A2+ است (*be*)', '<p>سطح ' + E('A2+') + ' است (' + E('<em>be</em>') + ')</p>', 'A2+ keeps its plus; brackets stay Persian'],
  ['> *a* → *b*\n> *c* → *d*', '<blockquote>\n<p lang="en" dir="ltr"><em>a</em> → <em>b</em><br><em>c</em> → <em>d</em></p>\n</blockquote>', 'each example on its own line'],
  ['Where are you from?', '<p lang="en" dir="ltr">Where are you from?</p>', 'an English block is LTR']
].forEach(c => { const got = page(c[0]); say(got === c[1], c[2] + ': ' + got); });

// read.html loads every data file a handbook needs
const tags = require('fs').readFileSync(require('path').join(__dirname, '../read.html'), 'utf8').match(/data\/[^"]+\.js/g) || [];
reg.files.filter(f => f.status === 'ready' && !/schema|reference|baseline/.test(f.kind || '') && f.path !== 'ids-baseline.js').forEach(f => (f.paths || [f.path]).forEach(p => say(tags.includes('data/' + p), 'read.html does not load data/' + p)));

if (failed) { console.log(failed + ' failed'); process.exit(1); }
console.log('all handbooks convert to HTML');
