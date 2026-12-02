#!/usr/bin/env node
/**
 * The cover rules fire: every handbook's real cover passes C.COV.*, and each broken cover below is caught by the rule
 * named beside it (and only by the cover rules).
 *
 *   node tests/cover.test.js
 */
'use strict';
const { EFL, EFLRender, EFLCheck, reg } = require('../tools/load.js');
let failed = 0;
const say = (ok, what) => { if (!ok) failed++; console.log((ok ? 'ok   ' : 'FAIL ') + what); };

const ids = (reg.catalog || []).flatMap(s => (s.handbooks || []).map(h => h.id));
ids.forEach(id => {
  const md = EFLRender.render(EFL.files, { id, kind: 'handbook' }).md;
  const issues = EFLCheck.coverOf(md);
  say(!issues.length, id + ' cover passes' + (issues.length ? ': ' + issues.map(i => i.rule + ' ' + i.msg).join('; ') : ''));
});

const good = EFLRender.cover(EFL.files, 'G02');
const first = good.indexOf('<td style="') + '<td style="'.length;
const cases = [
  ['C.COV.01', 'no cover before the handbook', () => EFLCheck.coverOf('![logo](x)\n\n# Title')],
  ['C.COV.01', 'no page break after the cover', () => EFLCheck.coverOf(good + '\n\n# Title')],
  ['C.COV.02', 'font-family', () => EFLCheck.cover(good.slice(0, first) + 'font-family:Tahoma;' + good.slice(first))],
  ['C.COV.02', 'direction', () => EFLCheck.cover(good.slice(0, first) + 'direction:rtl;' + good.slice(first))],
  ['C.COV.02', 'style on <tr>', () => EFLCheck.cover(good.replace('<tr>', '<tr style="background-color:#FFFFFF">'))],
  ['C.COV.02', 'a width in px', () => EFLCheck.cover(good.replace('width:100%', 'width:600px'))],
  ['C.COV.02', 'a named color', () => EFLCheck.cover(good.replace('color:#FFFFFF', 'color:white'))],
  ['C.COV.02', 'a nested table', () => EFLCheck.cover(good.replace('</td>', '<table><tr><td><p>x</p></td></tr></table>\n</td>'))],
  ['C.COV.02', 'a <div> line', () => EFLCheck.cover(good.replace('</table>', '<div>x</div>\n</table>'))],
  ['C.COV.03', 'Persian and English in one line', () => EFLCheck.cover(good.replace('>Handbook 2 of 5</p>', '>جزوهٔ Handbook</p>'))],
  ['C.COV.04', 'a picture without a width', () => EFLCheck.cover(good.replace(/ width="\d+"/, ''))]
];
cases.forEach(([rule, what, run]) => {
  const got = run(), rules = Array.from(new Set(got.map(i => i.rule)));
  say(rules.length === 1 && rules[0] === rule, rule + ' fires on ' + what + (rules.join(',') !== rule ? ' (got ' + (rules.join(', ') || 'nothing') + ')' : ''));
});
// a level code in a Persian line is fine
say(!EFLCheck.cover('<table><tr><td><p>سطح A1 تا A2+</p></td></tr></table>').length, 'a level code in a Persian line passes');

if (failed) { console.log(failed + ' failed'); process.exit(1); }
console.log('all cover cases pass');
