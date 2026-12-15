/* The color pairs of styles/tokens.css against WCAG 2.2 AA, in both themes: text 4.5:1, large text and the marks that
   say «here» (indicators, focus ring, a control's outline) 3:1. The tokens are read from the file itself, so a changed
   color is checked as it is written. Run: node tests/contrast.test.js */
'use strict';
const fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '../styles/tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

const block = sel => { const i = css.indexOf(sel + ' {'); if (i < 0) throw new Error('no ' + sel); return css.slice(i, css.indexOf('}', i)); };
const decls = b => Object.fromEntries([...b.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()]));
const root = decls(block(':root'));
const theme = t => Object.assign({}, root, decls(block('html[data-theme="' + t + '"]')));

function hex(vars, name, seen = 0) {
  let v = vars[name];
  if (v == null) throw new Error(name + ' is not defined');
  const m = v.match(/^var\((--[\w-]+)\)$/);
  if (m) return hex(vars, m[1], seen + 1);
  if (!/^#[0-9a-f]{6}$/i.test(v)) throw new Error(name + ' is not a color this test reads: ' + v);
  return v;
}
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const ratio = (a, b) => { const x = [lum(a), lum(b)].sort((p, q) => q - p); return (x[0] + .05) / (x[1] + .05); };

const TEXT = 4.5, MARK = 3;
// [foreground, background, minimum, what]
const PAIRS = [
  ['--color-text', '--color-bg', TEXT, 'body text on the page'],
  ['--color-text', '--color-surface', TEXT, 'body text in the text column'],
  ['--color-text', '--color-surface-raised', TEXT, 'text on the header and cards'],
  ['--color-text', '--color-surface-tint', TEXT, 'text in quotes'],
  ['--color-text-muted', '--color-bg', TEXT, 'muted text on the page'],
  ['--color-text-muted', '--color-surface', TEXT, 'muted text in the text column'],
  ['--color-text-muted', '--color-surface-raised', TEXT, 'muted text on cards'],
  ['--color-text-muted', '--color-surface-tint', TEXT, 'the version badge'],
  ['--color-primary', '--color-bg', TEXT, 'links on the page'],
  ['--color-primary', '--color-surface', TEXT, 'links in the text column'],
  ['--color-primary', '--color-surface-raised', TEXT, 'links on cards'],
  ['--color-on-primary', '--color-primary', TEXT, 'a primary button'],
  ['--color-on-primary', '--color-primary-hover', TEXT, 'a primary button, hovered'],
  ['--color-on-accent', '--color-accent', TEXT, 'a call to action'],
  ['--color-on-accent', '--color-accent-hover', TEXT, 'a call to action, hovered'],
  ['--color-danger', '--color-surface', TEXT, 'a wrong answer'],
  ['--color-success', '--color-surface', TEXT, 'a right answer'],
  ['--footer-text', '--footer-bg', TEXT, 'footer text'],
  ['--footer-strong', '--footer-bg', TEXT, 'footer name'],
  ['--footer-link-hover', '--footer-bg', TEXT, 'a footer link, hovered'],
  ['--color-accent-strong', '--color-bg', MARK, 'the active mark on the page'],
  ['--color-accent-strong', '--color-surface-raised', MARK, 'the active mark on the header and drawer'],
  ['--color-focus', '--color-bg', MARK, 'the focus ring on the page'],
  ['--color-focus', '--color-surface', MARK, 'the focus ring in the text column'],
  ['--color-border-strong', '--color-bg', MARK, 'a control outline'],
  ['--dot-idle', '--color-surface-raised', MARK, 'an idle dot']
];

let failed = 0;
for (const t of ['light', 'dark']) {
  const vars = theme(t);
  for (const [fg, bg, min, what] of PAIRS) {
    const r = ratio(hex(vars, fg), hex(vars, bg));
    if (r < min) { failed++; console.log('FAIL ' + t + ': ' + what + ' (' + fg + ' on ' + bg + ') ' + r.toFixed(2) + ' < ' + min); }
  }
}
// the cases fire: a pair below its minimum is caught
if (ratio('#FF6A4D', '#E8ECEF') >= TEXT) { failed++; console.log('FAIL the test passes coral text on fog'); }
// no component outside tokens.css holds a raw color
for (const f of ['base.css', 'chrome.css', 'home.css', 'read.css']) {
  const src = fs.readFileSync(path.join(__dirname, '../styles', f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media print\s*\{[\s\S]*$/, '');
  const raw = (src.match(/#[0-9a-f]{3,8}\b(?![\w-])|rgba?\([^)]*\)/gi) || []).filter(c => !/^#000$/i.test(c));   // #000 in masks is an alpha, not a color
  if (raw.length) { failed++; console.log('FAIL styles/' + f + ' holds raw colors: ' + raw.join(' ')); }
}
if (failed) { console.log(failed + ' failed'); process.exit(1); }
console.log('ok   ' + PAIRS.length + ' color pairs in both themes meet WCAG AA; components use tokens only');
