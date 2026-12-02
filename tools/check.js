// node tools/check.js [report.md] — runs the checker; exits 1 on any error or warning.
const fs = require('fs');
const { EFL, EFLRender, EFLCheck } = require('./load.js');
const R = EFLCheck.run(EFL.files, (f, e) => EFLRender.render(f, e));
const c = {}; R.issues.forEach(i => { c[i.sev] = (c[i.sev] || 0) + 1; });
console.log('errors', c.error || 0, 'warnings', c.warn || c.warning || 0, 'info', c.info || 0, 'waived', R.waived);
if (process.argv[2]) fs.writeFileSync(process.argv[2], EFLCheck.report(EFL.files, R));
if (R.issues.some(i => i.sev !== 'info')) process.exit(1);
