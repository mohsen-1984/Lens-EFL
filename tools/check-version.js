#!/usr/bin/env node
/**
 * The release number has one source, `release` in data/registry.js. This lists every other place that shows it and
 * fails until they all say the same; the site's pages and scripts must not write the number themselves.
 *
 *   node tools/check-version.js
 */
'use strict';
const fs = require('fs'), path = require('path');
const { EFL, EFLRender, reg, root } = require('./load.js');
const rel = reg.release;
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const problems = [];
const expect = (where, ok, what) => { if (!ok) problems.push(where + ': ' + what); };

expect('data/registry.js', /^\d+\.\d+\.\d+$/.test(rel || ''), 'release must be three-part semver (x.y.z), is "' + rel + '"');

// every generated document that carries the release line shows this release
const line = EFLRender.release();
for (const f of reg.files.filter(f => f.status === 'ready' && f.loaded && f.out)) {
  const md = read(path.join('out', f.out));
  const shown = md.match(/^\*نسخهٔ (\S+) — Release (\S+)/m);
  if (shown) expect('out/' + f.out, shown[1] === rel && shown[2] === rel && md.includes(line), 'shows ' + shown[1] + ', not ' + rel + ' (run node tools/render.js)');
}

// every handbook's cover shows this release (the handbooks have no header block after the cover, D-046)
for (const f of reg.files.filter(f => f.status === 'ready' && f.loaded && f.out && f.kind === 'handbook')) {
  const cover = read(path.join('out', f.out)).match(/>نسخهٔ (\S+)<\/p>/);
  expect('out/' + f.out, cover && cover[1] === rel, 'cover shows ' + (cover ? cover[1] : 'no version') + ', not ' + rel + ' (run node tools/render.js)');
}

// README: the series table and the release section
const readme = read('README.md');
const inTable = readme.match(/\| نسخهٔ (\S+) \|$/gm) || [];
expect('README.md', inTable.length >= 2, 'the series table should give the version in both rows');
inTable.forEach(m => expect('README.md', m === '| نسخهٔ ' + rel + ' |', 'series table says ' + m));
const current = readme.match(/نسخهٔ فعلی \*\*(\S+)\*\*/);
expect('README.md', current && current[1] === rel, 'release section says ' + (current ? current[1] : 'nothing'));

// CHANGELOG: the newest section is this release
const newest = read('CHANGELOG.md').match(/^## \[(\d[^\]]*)\]/m);   // [Unreleased] is skipped
expect('CHANGELOG.md', newest && newest[1] === rel, 'newest section is ' + (newest ? newest[1] : 'missing'));

// the site reads the release from the registry and writes no number of its own
expect('scripts/config.js', /release: R\.release \|\| ''/.test(read('scripts/config.js')) && /text: R\.release \|\| ''/.test(read('scripts/config.js')),
  'must take the release (and the version badge) from registry.js, with no fallback number');
expect('scripts/home.js', /rel = R\.release \|\| ''/.test(read('scripts/home.js')), 'must take the release from registry.js, with no fallback number');
['index.html', 'read.html', 'scripts/config.js', 'scripts/home.js', 'scripts/read.js', 'scripts/chrome.js'].forEach(f => {
  const m = read(f).match(/\b\d+\.\d+\.\d+\b/g) || [];
  expect(f, !m.includes(rel), 'writes the release number ' + rel + ' itself');
});

if (problems.length) { console.log('release ' + rel + ' — not everywhere:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('release ' + rel + ' everywhere');
