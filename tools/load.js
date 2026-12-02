// Loads docs/build.html's renderer and checker plus all data files into Node — the same code the browser runs.
const fs = require('fs'), path = require('path'), vm = require('vm');
const docs = process.env.DOCS || path.join(__dirname, '..', 'docs');
const html = fs.readFileSync(path.join(docs, 'build.html'), 'utf8');
const grab = id => { const a = html.indexOf('<script id="' + id + '">'); const b = html.indexOf('</script>', a); return html.slice(a + html.slice(a).indexOf('>') + 1, b); };
global.window = global;
const run = (code, name) => vm.runInThisContext(code, { filename: name });
run(fs.readFileSync(path.join(docs, 'data/registry.js'), 'utf8'), 'registry.js');
run(grab('renderer'), 'renderer'); run(grab('checker'), 'checker');
const reg = EFL.registry; reg.files = EFLRender.flat(reg);
for (const f of reg.files.filter(f => f.status === 'ready')) for (const p of (f.paths || [f.path])) {
  const fp = path.join(docs, 'data', p); if (fs.existsSync(fp)) run(fs.readFileSync(fp, 'utf8'), p); f.loaded = true;
}
EFLRender.assemble(EFL); if (EFL.baseline) EFLCheck.baseline = EFL.baseline;
module.exports = { EFL, EFLRender, EFLCheck, reg, docs };
