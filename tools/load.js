// Loads lib/ (Render, Check, Html with vendored marked) and every ready data file into Node — the same code the pages run.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = process.env.LENS_ROOT || path.join(__dirname, '..');
global.window = global;
const run = file => vm.runInThisContext(fs.readFileSync(path.join(root, file), 'utf8'), { filename: file });
run('data/registry.js'); run('vendor/marked.umd.min_18.0.14.js'); run('lib/Render.js'); run('lib/Check.js'); run('lib/Html.js');
const reg = EFL.registry; reg.files = EFLRender.flat(reg);
for (const f of reg.files.filter(f => f.status === 'ready')) for (const p of (f.paths || [f.path])) {
  if (fs.existsSync(path.join(root, 'data', p))) run('data/' + p); f.loaded = true;
}
EFLRender.assemble(EFL); if (EFL.baseline) EFLCheck.baseline = EFL.baseline;
module.exports = { EFL, EFLRender, EFLCheck, EFLHtml, reg, root };
