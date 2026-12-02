// node tools/render.js [outDir] — writes every ready file's Markdown (default docs/out).
// With --verify, writes nothing and exits 1 if docs/out differs from the data.
const fs = require('fs'), path = require('path');
const { EFL, EFLRender, reg, docs } = require('./load.js');
const verify = process.argv.includes('--verify');
const out = process.argv.slice(2).find(a => !a.startsWith('--')) || path.join(docs, 'out');
let stale = 0;
reg.files.filter(f => f.status === 'ready' && f.loaded && f.out).forEach(f => {
  const r = EFLRender.render(EFL.files, f), fp = path.join(out, f.out);
  if (r.warnings.length) console.log(f.id, 'warnings', r.warnings);
  if (verify) { if (!fs.existsSync(fp) || fs.readFileSync(fp, 'utf8') !== r.md) { console.log('stale:', f.out); stale++; } }
  else fs.writeFileSync(fp, r.md);
});
if (stale) process.exit(1);
