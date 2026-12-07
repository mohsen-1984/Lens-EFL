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

(reg.catalog || []).forEach(s => (s.handbooks || []).forEach(hb => {
  const r = EFLHtml.handbook(EFL.files, hb.id);
  if (!say(r, hb.id + ': no HTML')) return;
  const md = EFLHtml.body(EFLRender.render(EFL.files, { id: hb.id, kind: 'handbook' }).md);
  const want = blocks(md), parts = [r.front].concat(r.units, r.back), html = parts.map(p => p.html).join('\n');
  const ids = parts.flatMap(p => p.sections.map(x => x.id));
  const text = html.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code>[\s\S]*?<\/code>/g, '').replace(/<[^>]*>/g, '');
  const ok = [
    say(JSON.stringify(r.units.map(u => u.id)) === JSON.stringify((hb.lessons || []).map(l => l.id)), hb.id + ': units are not the catalog lessons in order'),
    say(ids.length === want.headings, hb.id + ': ' + ids.length + ' headings, the Markdown has ' + want.headings),
    say(new Set(ids).size === ids.length, hb.id + ': heading ids repeat'),
    say((html.match(/<table>/g) || []).length === want.tables, hb.id + ': tables ' + (html.match(/<table>/g) || []).length + ' of ' + want.tables),
    say((html.match(/class="code code-prompt"/g) || []).length === want.prompts, hb.id + ': prompt blocks ' + (html.match(/class="code code-prompt"/g) || []).length + ' of ' + want.prompts),
    say(!/\*\*|\]\(|^#{1,6} /m.test(text), hb.id + ': Markdown left unconverted: ' + ((text.match(/.{0,30}(\*\*|\]\().{0,30}/) || [''])[0])),
    say(!/page-break-after/.test(html), hb.id + ': the cover or page break reached the HTML'),
    say(r.units.every(u => u.sections[0] && u.sections[0].id === u.id.replace('.', '-') && u.sections[0].level === 2), hb.id + ': a unit does not open with its lesson heading')
  ].every(Boolean);
  if (ok) console.log('ok   ' + hb.id + ': ' + r.units.length + ' lessons, ' + r.back.length + ' back parts, ' + ids.length + ' headings, ' + want.tables + ' tables, ' + want.prompts + ' prompts');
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

if (failed) { console.log(failed + ' failed'); process.exit(1); }
console.log('all handbooks convert to HTML');
