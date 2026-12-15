/* lib/Render.js — EFLRender — the renderer: data to Markdown. No DOM; shared by build.html, tools/ (Node) and the future reader. */
/* ═════════════ Renderer — داده به Markdown ═════════════
 * بدون وابستگی به DOM تا در هر محیطی اجرا شود.
 */
(function (root) {
  const R = {};

  /* ── ابزارهای پایه ── */
  const bi = t => t ? (t.fa + ' — ' + t.en) : '';
  const h = (lvl, title, prefix) => '#'.repeat(lvl) + ' ' + (prefix ? prefix + ': ' : '') + bi(title);
  const cell = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  function table(head, rows) {
    const out = ['| ' + head.map(cell).join(' | ') + ' |', '|' + head.map(() => '---').join('|') + '|'];
    rows.forEach(r => out.push('| ' + r.map(cell).join(' | ') + ' |'));
    return out.join('\n');
  }
  const quote = lines => lines.map(l => '> ' + l).join('\n>\n').replace(/\n>\n(> - )/g, '\n$1');
  function quoteBlock(lines) {           // سطر نثر جدا، اقلام فهرست پشت‌سرهم
    const isLi = l => /^- /.test(l), out = [];
    lines.forEach((l, i) => {
      if (i > 0 && !(isLi(l) && (isLi(lines[i - 1]) || /:$/.test(lines[i - 1])))) out.push('>');
      out.push('> ' + l);
    });
    return out.join('\n');
  }
  const code = s => s.includes('`') ? '`` ' + s + ' ``' : '`' + s + '`';

  /* ── کانتکست ارجاع ── */
  function makeCtx(files, fileId) {
    return { files, fileId, seenTerms: new Set(), warnings: [] };
  }
  function findTerm(ctx, id) {
    const c = ctx.files.C00; if (!c) return null;
    return (c.glossary || []).find(t => t.id === id) || null;
  }
  function lessonNumber(id) { const m = /^G\.L(\d+)$/.exec(id) || /^P\.L(\d+)$/.exec(id); return m ? parseInt(m[1], 10) : null; }
  let SECS = {};                          // شمارهٔ بخش از جایگاه، نه از Id
  function secNumber(id) { if (SECS[id]) return SECS[id]; const m = /^([GP])0(\d)\.S(\d+)$/.exec(id); return m ? (parseInt(m[2], 10) + '.' + parseInt(m[3], 10)) : null; }

  /* جداکنندهٔ فهرست: میان اقلام انگلیسی ویرگول لاتین، وگرنه ویرگول فارسی (C.TYP.05، D-033) */
  const isLatinItem = x => /^[`*(A-Za-z]/.test(String(x)) && !/^\[\[(lesson|lessons|sec|file|hb|term|band|block)/.test(String(x));
  const joinList = arr => arr.join(arr.length && arr.every(isLatinItem) ? ', ' : '، ');
  /* ارجاع به درس سری دیگر، از جزوه‌ای از یک سری: «درس گرامر 2»، «درس تلفظ 12» */
  function crossSeries(ctx, id) {
    const me = (ctx.fileId || '')[0], it = id[0];
    return (/^[GP]$/.test(me) && me !== it) ? (it === 'G' ? 'گرامر ' : 'تلفظ ') : '';
  }
  function resolveRef(ctx, type, id) {
    switch (type) {
      case 'term': {
        const t = findTerm(ctx, id);
        if (!t) { ctx.warnings.push('اصطلاح ناشناخته: ' + id); return id; }
        if (ctx.seenTerms.has(id)) return t.fa;
        ctx.seenTerms.add(id);
        return '**' + t.fa + ' — ' + t.en + '**';
      }
      case 'lesson': { const n = lessonNumber(id); if (n == null) { ctx.warnings.push('درس ناشناخته: ' + id); return id; } return 'درس ' + crossSeries(ctx, id) + n; }
      case 'sec': { const n = secNumber(id); if (!n) { ctx.warnings.push('بخش ناشناخته: ' + id); return id; } const f = id.split('.')[0]; if (ctx.fileId && f !== ctx.fileId && f[0] !== ctx.fileId[0]) return 'بخش ' + n + ' جزوهٔ ' + (f[0] === 'G' ? 'گرامر ' : 'تلفظ ') + parseInt(f.slice(1), 10); return 'بخش ' + n; }
      case 'lessons': {
        let m = /^([GP]\.L\d+)-([GP]\.L\d+)$/.exec(id);
        if (m) return 'درس‌های ' + crossSeries(ctx, m[1]) + lessonNumber(m[1]) + ' تا ' + lessonNumber(m[2]);
        const ns = id.split(',').map(lessonNumber);
        if (ns.length < 2 || ns.some(n => n == null)) { ctx.warnings.push('فهرست درس نامعتبر: ' + id); return id; }
        return 'درس‌های ' + crossSeries(ctx, id) + ns.slice(0, -1).join('، ') + ' و ' + ns[ns.length - 1];
      }
      case 'pit': case 'ai': return '`' + id + '`';
      case 'pron': { try { return R.respell(ctx.files, id.split('|').pop()); } catch (e) { ctx.warnings.push('تلفظ نامعتبر: ' + id + ' — ' + e.message); return id; } }
      case 'rs': case 'rsx': return R.rsFormat(id);
      case 'block': {
        const b = (ctx.files.C00.blocks || []).find(x => x.id === id);
        if (!b) { ctx.warnings.push('بلوک ناشناخته: ' + id); return id; }
        return b.emoji + ' ' + b.title.fa;
      }
      case 'file': {
        const m = /^([GP])0(\d)$/.exec(id); if (!m) { ctx.warnings.push('فایل ناشناخته: ' + id); return id; }
        const same = ctx.fileId && ctx.fileId[0] === m[1];
        return same ? 'جزوهٔ ' + m[2] : (m[1] === 'G' ? 'جزوهٔ گرامر ' : 'جزوهٔ تلفظ ') + m[2];
      }
      case 'hb': {
        const h = R.hbOfLesson(ctx.files, id);
        if (!h) { ctx.warnings.push('جزوهٔ درس ناشناخته: ' + id); return id; }
        return resolveRef(ctx, 'file', h.id);
      }
      case 'band': {
        const L = R.bandLetter ? R.bandLetter(ctx, id) : null;
        if (!L) { ctx.warnings.push('بند ناشناخته: ' + id); return id; }
        return 'تمرین «' + L + '»';
      }
      default: ctx.warnings.push('نوع ارجاع ناشناخته: ' + type); return id;
    }
  }
  /* متن درون‌خطی: ارجاع‌ها حل می‌شوند، مگر داخل `کد` */
  function inline(ctx, s) {
    if (s == null) return '';
    const parts = String(s).split(/(`[^`]*`)/);
    return parts.map(p => p.startsWith('`') ? p :
      p.replace(/\[\[([a-z]+):([^\]]+)\]\]/g, (_, t, id) => resolveRef(ctx, t, id))).join('');
  }
  const I = (ctx, s) => inline(ctx, s);
  const xo = (ok, bad) => {               // C.PIT.02 — غلط اول
    const parts = [];
    (bad || []).forEach(b => parts.push('✗ ' + b));
    (ok || []).forEach(o => parts.push('✓ ' + o));
    return parts.join(' · ');
  };
  function rule(ctx, r) {
    const lines = ['**' + bi(r.title) + '** `' + r.id + '` — ' + I(ctx, r.text)];
    const ex = xo(r.ok, r.bad);
    if (ex) lines.push(ex);
    return lines.join('\n\n');
  }
  const rules = (ctx, list) => (list || []).map(r => rule(ctx, r)).join('\n\n');

  /* ── سربرگ سند نویسنده ── */
  function authorHeader(files, doc) {
    const H = files.C00.header;
    return '**' + bi(H.brand || H.title) + '**\n\n*' + (doc.audienceNote || H.authorDoc.fa) + '*\n\n---';
  }
  function checklist(ctx, groups) {
    const all = [];
    groups.forEach(list => (list || []).forEach(r => { if (r && r.id && r.title) all.push(r); }));
    const auto = all.filter(r => r.check), human = all.filter(r => !r.check);
    const li = r => '- [ ] ' + r.title.fa + ' — `' + r.id + '`';
    return [h(2, { fa: 'سیاههٔ بازبینی', en: 'Checklist' }),
      'قاعده‌هایی که `build.html` خودکار می‌سنجد، و قاعده‌هایی که فقط با خواندن انسانی سنجیده می‌شوند.',
      h(3, { fa: 'وارسی خودکار', en: 'Automated' }), auto.map(li).join('\n'),
      h(3, { fa: 'وارسی انسانی', en: 'Human Review' }), human.map(li).join('\n')].join('\n\n');
  }

  /* ═════════════ C00 ═════════════ */
  R.core = function (files) {
    const D = files.C00, ctx = makeCtx(files, 'C00'), out = [];
    out.push(authorHeader(files, D));
    out.push(h(1, D.title));
    D.intro.forEach(p => out.push(I(ctx, p)));

    out.push(h(2, { fa: 'منشور', en: 'The Charter' }));
    out.push('این ' + D.charter.length + ' اصل روح مجموعه‌اند. هر درس از هر دو سری با آن‌ها سنجیده می‌شود، و در تعارض، منشور بر هر قاعدهٔ دیگری مقدم است.');
    D.charter.forEach((c, i) => { out.push(h(3, c.title, String(i + 1))); out.push(I(ctx, c.text) + ' `' + c.id + '`'); });

    out.push(h(2, { fa: 'صدا و لحن', en: 'Voice' }));
    out.push(rules(ctx, D.voice));

    out.push(h(2, { fa: 'سربرگ', en: 'Header Block' }));
    out.push(I(ctx, D.header.note));
    ['G', 'P'].forEach(s => {
      out.push(h(3, s === 'G' ? { fa: 'سری گرامر', en: 'Grammar Series' } : { fa: 'سری تلفظ', en: 'Pronunciation Series' }));
      out.push(quote(R.headerLines(files, s)));
    });

    out.push(h(2, { fa: 'Id و فضای نام‌ها', en: 'Ids & Namespaces' }));
    out.push('هر چیزی که به آن ارجاع داده می‌شود یا فراگیر به آن پاسخ می‌دهد، Id دارد. الگوها را checker می‌سنجد.');
    out.push(table(['چیز', 'الگو', 'نمونه', 'توضیح'], D.namespaces.map(n => [n.thing.fa + ' — ' + n.thing.en, '`' + n.pattern + '`', n.example, n.note || ''])));
    out.push(rules(ctx, D.idRules));
    if (D.fileRules) { out.push(h(2, { fa: 'فایل‌های داده', en: 'Data Files' })); out.push(rules(ctx, D.fileRules)); }

    out.push(h(2, { fa: 'نشانه‌گذاری درون‌متنی', en: 'Inline Markup & References' }));
    out.push(I(ctx, D.markup.intro));
    out.push(table(['نشانه', 'کار'], D.markup.inline.map(m => [code(m.sign), m.job.fa])));
    out.push(table(['ارجاع', 'خروجی'], D.markup.refs.map(m => ['`' + m.sign + '`', m.renders])));
    out.push(rules(ctx, D.markup.rules));

    out.push(h(2, { fa: 'تایپوگرافی', en: 'Typography' }));
    out.push('قاعدهٔ حاکم همان اصل هفتم منشور است: هر نشانه یک کار، و هر کار یک نشانه. وقتی یک نشانه دو کار انجام دهد، خواننده باید از روی بافت حدس بزند — و در متنی که هم‌زمان دو خط و دو زبان دارد، آن حدس اغلب غلط از آب درمی‌آید.');
    out.push(rules(ctx, D.typography));
    out.push(h(3, { fa: 'استثناهای اعلام‌شده', en: 'Declared Exceptions' }));
    out.push('تنها جاهایی که یک نشانه بیش از یک کار دارد. هر استثنای تازه باید اینجا ثبت شود، وگرنه خطاست.');
    out.push(table(['Id', 'نشانه', 'کارها', 'چرا مجاز است'], D.exceptions.map(e => ['`' + e.id + '`', '`' + e.sign + '`', e.jobs.fa, e.why])));

    out.push(h(2, { fa: 'عنوان‌ها', en: 'Headings' }));
    out.push(rules(ctx, D.headings));

    if (D.cover) {
      out.push(h(2, { fa: 'جلد', en: 'Cover' }));
      out.push(I(ctx, D.cover.note));
      out.push(rules(ctx, D.cover.rules));
    }

    out.push(h(2, { fa: 'ترتیب‌نماها', en: 'Ordinal Markers' }));
    out.push(I(ctx, D.ordinals.text) + ' `' + D.ordinals.id + '`');
    out.push('✗ ' + D.ordinals.bad + ' · ✓ ' + D.ordinals.ok);
    out.push('ترتیب کامل: ' + D.ordinals.sequence.join('، '));

    out.push(h(2, { fa: 'واژه‌های هم‌نگاشت', en: 'Homographs' }));
    out.push(I(ctx, D.homographsIntro) + ' `' + D.homographRule.id + '`');
    out.push(table(['واژه', 'اولین بار', 'معادل'], D.homographs.map(x => [x.word, x.voweled, x.alt.join('، ')])));

    out.push(h(2, { fa: 'رجیستری بلوک‌ها', en: 'Block Registry' }));
    out.push(I(ctx, D.blocksIntro));
    out.push(table(['نشان', 'Id', 'عنوان', 'Lucide', 'سری', 'کار'], D.blocks.map(b => [b.emoji, '`' + b.id + '`', bi(b.title), '`' + b.lucide + '`', joinList(b.series), b.job])));

    out.push(h(2, { fa: 'انواع واحد', en: 'Unit Types' }));
    out.push(I(ctx, D.unitTypesIntro));
    out.push(table(['Id', 'نوع', 'Lucide', 'شکل عنوان'], D.unitTypes.map(u => ['`' + u.id + '`', bi(u.title), '`' + u.lucide + '`', '`' + u.heading + '`'])));

    out.push(h(2, { fa: 'انواع بند تمرین', en: 'Exercise Band Types' }));
    out.push(I(ctx, D.bandsIntro));
    const keyLabel = { full: 'کامل', sample: 'نمونه‌پاسخ', none: 'ندارد' };
    out.push(table(['Id', 'نوع', 'رتبه', 'سری', 'پاسخ‌نامه', 'Lucide', 'کار'], D.bandTypes.map(b => ['`' + b.id + '`', bi(b.title), b.rank, joinList(b.series), keyLabel[b.key], '`' + b.lucide + '`', b.job + (b.pattern ? ' · `' + b.pattern + '`' : '')])));
    out.push(rules(ctx, D.bandRules));

    out.push(h(2, { fa: 'پنج نوع تفاوت', en: 'The Five Contrast Types' }));
    out.push(I(ctx, D.contrastIntro));
    out.push(table(['نوع', 'چه اتفاقی می‌افتد', 'خطای حاصل', 'راهبرد', 'نمونه'], D.contrastTypes.map(c => [c.n + ': ' + bi(c.title), c.happens, c.error, c.strategy, c.example])));
    out.push(h(3, { fa: 'منبع دام', en: 'Pitfall Source' }));
    out.push(table(['Id', 'منبع', 'توضیح'], D.pitfallSources.map(s => ['`' + s.id + '`', bi(s.title), s.text])));
    out.push(rules(ctx, D.pitfallRules));

    out.push(h(2, { fa: 'گونهٔ زبانی', en: 'Register' }));
    out.push(I(ctx, D.register.intro));
    out.push(h(3, { fa: 'فارسی', en: 'Persian' })); out.push(rules(ctx, D.register.persian));
    out.push(h(3, { fa: 'انگلیسی', en: 'English' })); out.push(rules(ctx, D.register.english));
    out.push(h(3, { fa: 'بی‌طرفی', en: 'Neutrality' })); out.push(rules(ctx, D.register.neutrality));

    out.push(h(2, { fa: 'اصطلاح‌نامه', en: 'Glossary' }));
    out.push(I(ctx, D.glossaryIntro));
    out.push(table(['English', 'معادل برگزیده', 'معادل‌های دیگر', 'سری', 'توضیح'], D.glossary.map(t => [t.en, '**' + t.fa + '**', t.alt.join('، '), joinList(t.series), I(ctx, t.note)])));

    out.push(h(2, { fa: 'پرامپت‌ها', en: 'Prompts' }));
    out.push(I(ctx, D.prompts.intro));
    out.push(h(3, { fa: 'پرامپت مادر', en: 'Master Prompt' }));
    out.push(fence(D.prompts.master.en));
    out.push(h(3, { fa: 'افزودهٔ تلفظ', en: 'Pronunciation Addendum' }));
    out.push(fence(D.prompts.addenda.P.en));
    out.push(I(ctx, D.prompts.addenda.P.note));
    out.push(h(3, { fa: 'الگوها', en: 'Patterns' }));
    out.push(table(['الگو', 'نام', 'مهارت', 'سری', 'Lucide', 'کار'], D.prompts.patterns.map(p => ['`' + p.id + '`', p.name.en + ' — ' + p.name.fa, p.skill, joinList(p.series), '`' + p.lucide + '`', p.job])));
    out.push(rules(ctx, D.prompts.rules));

    out.push(h(2, { fa: 'پاسخ‌نامه', en: 'Answer Key' }));
    const K = D.answerKey;
    out.push(I(ctx, K.text) + ' `' + K.id + '`');
    out.push('نمونهٔ رندر:');
    out.push(table(K.head.fa, [['الف', '1- *She ___ a nurse.*', '*is*', 'فاعل مفرد ← *is*'], ['', '2- *We ___ students.*', '*are*', '*we* ← *are*'], ['ت', K.sampleLabel, '*I am a student.*', 'جملهٔ با *be*'], ['', '', '*I am fourteen.*', 'سن با *be*']]));
    out.push('برای بند بدون پاسخ‌نامه: «' + K.noKeyText + '»');

    out.push(checklist(ctx, [D.charter.map(c => Object.assign({ check: false }, c)), D.voice, D.idRules, D.fileRules, D.markup.rules, D.typography, D.headings, D.cover ? D.cover.rules : [], D.bandRules, D.pitfallRules, D.register.persian, D.register.english, D.register.neutrality, D.prompts.rules]));
    return { md: out.join('\n\n') + '\n', warnings: ctx.warnings };
  };

  /* سطر سری از فایل قواعد همان سری می‌آید (G00، P00)؛ نام تجاری، عنوان و شعار از C00 */
  R.seriesLine = function (files, series) {
    const c = files[series + '00'];
    return (c && c.seriesLine) || { fa: 'سطر سری در `' + series + '00` ثبت می‌شود', en: '' };
  };
  R.release = function () {
    const rg = (typeof EFL !== 'undefined' && EFL.registry) || {};
    return rg.release ? '*نسخهٔ ' + rg.release + ' — Release ' + rg.release + (rg.updated ? ' (' + rg.updated + ')' : '') + '*' : '';
  };
  R.headerLines = function (files, series) {
    const H = files.C00.header, s = R.seriesLine(files, series);
    const rel = R.release();
    return ['**' + bi(H.brand) + '**', '**' + bi(H.title) + '**', '*' + H.tagline.fa + ' — ' + H.tagline.en + '*', s.fa, s.en, rel].filter(Boolean);
  };

  /* The cover's data: everything a cover shows, from the catalog (number, titles, level, the series' five
     handbooks), C00 (header, cover labels, contact), G00/P00 (the series line), C00-assets (colors, logo) and the
     registry (release and its date). One source for the Markdown cover (R.cover), and later the web reader's handbook
     header and the per-handbook og-image. */
  R.coverData = function (files, id) {
    const ser = R.series(id[0]), hbs = ser.handbooks || [], hb = hbs.find(h => h.id === id);
    const C = files.C00, A = files.C00A, rg = (root.EFL && root.EFL.registry) || {};
    if (!hb || !C || !C.cover || !A || !A.cover) return null;
    const K = C.cover, word = K.seriesWord[id[0]];
    const fill = (t, v) => t.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? v[k] : m);
    // a handbook without a level of its own (the foundations, '—') takes the series' span: the first and last lesson
    // handbooks' ends; Persian «تا» becomes an en dash in English
    const ends = l => String(l).split(/\s*(?:تا|–|→)\s*/);
    const lh = hbs.filter(h => h.kind === 'lessons' && h.level && h.level !== '—');
    const level = (hb.level && hb.level !== '—' ? hb.level : (lh.length ? ends(lh[0].level)[0] + ' تا ' + ends(lh[lh.length - 1].level).slice(-1)[0] : ''))
      .replace(/\s*تا\s*/g, '–');
    const line = R.seriesLine(files, id[0]);
    return {
      id: id, series: id[0], n: hb.n, total: hbs.length, title: hb.title,
      kicker: { fa: fill(K.labels.kicker.fa, { series: word.fa, n: hb.n }), en: fill(K.labels.kicker.en, { series: word.en, n: hb.n, level: level }) },
      steps: hbs.map(h => ({ n: h.n, label: fill(K.labels.step.fa, { n: h.n }), title: h.title.fa, at: h.n < hb.n ? 'past' : h.n === hb.n ? 'current' : 'ahead' })),
      of: { fa: fill(K.labels.of.fa, { n: hb.n, total: hbs.length }), en: fill(K.labels.of.en, { n: hb.n, total: hbs.length }) },
      brand: C.header.brand, efl: K.efl, heading: C.header.title, tagline: C.header.tagline,
      seriesLine: { fa: String(line.fa).split(' — ')[0], en: line.en },          // the Persian line without its level part
      release: rg.release ? { fa: fill(K.labels.release.fa, { release: rg.release }), date: rg.updated ? R.dates(rg.updated, K.months) : null } : null,
      contact: K.contact,
      colors: Object.assign({}, A.cover.neutral, A.cover.series[id[0]]),
      fit: A.cover.fit || null,
      logo: A.svgs && A.svgs.logo ? { alt: A.svgs.logo.alt, svg: A.svgs.logo.svg } : null
    };
  };
  /* 'YYYY-MM-DD' → { fa: '11 آذر 1405', en: 'December 2, 2026' } (the Persian calendar from Intl, months from C00) */
  R.dates = function (iso, months) {
    const d = new Date(iso + 'T12:00:00Z'), num = {};
    new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' })
      .formatToParts(d).forEach(p => { if (p.type !== 'literal') num[p.type] = parseInt(p.value, 10); });
    return { fa: num.day + ' ' + months[num.month - 1] + ' ' + num.year,
      en: new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d) };
  };

  /* The cover as HTML in Kelk's subset (C.COV.02): six tables — brand, series title, the handbook, the five handbooks,
     the series line, release and contact — one <p> per line, Persian and English on separate lines (C.COV.03); no
     font and no direction, Kelk decides both. */
  R.cover = function (files, id) {
    const d = R.coverData(files, id);
    if (!d) return '';
    const x = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const k = d.colors;
    const p = (style, text) => '<p style="' + style + '">' + text + '</p>';
    const td = (style, lines, attr) => '<td' + (attr || '') + ' style="' + style + '">\n' + lines.join('\n') + '\n</td>';
    const table = (style, rows) => '<table style="' + style + '">\n' + rows.map(r => '<tr>\n' + r.join('\n') + '\n</tr>').join('\n') + '\n</table>';
    const out = [];
    // 1. brand: the logo, «لنز», Lens EFL and what EFL means
    out.push(table('width:100%; border-bottom:1pt solid ' + k.rule + ';', [[
      td('width:14%; text-align:right; vertical-align:middle; padding:0 0 14pt 0;',
        [d.logo ? '<p><img src="data:image/svg+xml;base64,' + b64(d.logo.svg) + '" width="76" alt="Lens EFL"></p>' : '<p></p>']),
      td('width:36%; text-align:right; vertical-align:middle; padding:0 8pt 14pt 0;',
        [p('font-size:34pt; font-weight:bold; color:' + k.ink + ';', x(d.brand.fa))]),
      td('width:50%; text-align:left; vertical-align:middle; padding:0 0 14pt 0;', [
        p('font-size:16pt; font-weight:bold; color:' + k.accent + ';', x(d.brand.en)),
        p('font-size:8pt; color:' + k.muted + ';', x(d.efl.en)),
        p('font-size:8pt; color:' + k.muted + ';', x(d.efl.fa))])
    ]]));
    // 2. the series' title and tagline
    out.push(table('width:100%;', [[td('text-align:center; padding:30pt 0 30pt 0;', [
      p('font-size:27pt; font-weight:bold; color:' + k.ink + ';', x(d.heading.fa)),
      p('font-size:14pt; color:' + k.slate + ';', x(d.heading.en)),
      p('font-size:11pt; color:' + k.accent + ';', x(d.tagline.fa)),
      p('font-size:9.5pt; font-style:italic; color:' + k.muted + ';', x(d.tagline.en))])]]));
    // 3. the handbook: its number, and its titles in the series' color
    out.push(table('width:100%;', [[
      td('width:28%; text-align:center; vertical-align:middle; background-color:' + k.dark + '; padding:14pt;',
        [p('font-size:110pt; font-weight:bold; color:' + k.number + ';', String(d.n))]),
      td('width:72%; text-align:right; vertical-align:middle; background-color:' + k.hero + '; padding:36pt 24pt;', [
        p('font-size:11pt; font-weight:bold; color:' + k.soft + ';', x(d.kicker.fa)),
        p('font-size:' + (d.fit && d.title.fa.length > d.fit.titleFaChars ? d.fit.titleFaSmall : '32pt') + '; font-weight:bold; color:' + k.title + ';', x(d.title.fa)),
        p('font-size:16pt; font-weight:bold; color:' + k.title + ';', x(d.title.en)),
        p('font-size:9pt; color:' + k.soft + ';', x(d.kicker.en))])
    ]]));
    // 4. the series' five handbooks: behind, this one, ahead
    const w = Math.round(100 / d.steps.length);
    const step = (s, i) => {
      const top = 'border-top:5pt solid ' + k.steps[i % k.steps.length] + ';', base = 'width:' + w + '%; text-align:center; vertical-align:top; padding:9pt 4pt; ';
      if (s.at === 'current') return td(base + 'background-color:' + k.dark + '; ' + top + ' border-bottom:3pt solid ' + k.steps[i % k.steps.length] + ';', [
        p('font-size:10pt; font-weight:bold; color:' + k.current + ';', x(s.label)), p('font-size:8pt; font-weight:bold; color:' + k.current + ';', x(s.title))]);
      if (s.at === 'past') return td(base + 'background-color:' + k.light + '; ' + top, [
        p('font-size:9pt; font-weight:bold; color:' + k.slate + ';', x(s.label)), p('font-size:7.5pt; color:' + k.slate + ';', x(s.title))]);
      const dash = '1pt dashed ' + k.rule;
      return td(base + 'background-color:' + k.paper + '; ' + top + ' border-bottom:' + dash + '; border-left:' + dash + '; border-right:' + dash + ';', [
        p('font-size:9pt; color:' + k.muted + ';', x(s.label)), p('font-size:7.5pt; color:' + k.muted + ';', x(s.title))]);
    };
    out.push(table('width:100%;', [d.steps.map(step), [td('text-align:center; padding:8pt 0 18pt 0;', [
      p('font-size:8.5pt; color:' + k.muted + ';', x(d.of.fa)), p('font-size:8pt; color:' + k.muted + ';', x(d.of.en))], ' colspan="' + d.steps.length + '"')]]));
    // 5. the series line
    out.push(table('width:100%; border-top:1pt solid ' + k.rule + ';', [[td('text-align:center; padding:20pt 0 22pt 0;', [
      p('font-size:10pt; font-weight:bold; color:' + k.ink + ';', x(d.seriesLine.fa)),
      p('font-size:9pt; color:' + k.slate + ';', x(d.seriesLine.en))])]]));
    // 6. release and its date; contact
    const rel = d.release ? [p('font-size:9pt; font-weight:bold; color:' + k.slate + ';', x(d.release.fa))].concat(d.release.date ? [
      p('font-size:9pt; color:' + k.slate + ';', x(d.release.date.fa)), p('font-size:8.5pt; color:' + k.muted + ';', x(d.release.date.en))] : []) : ['<p></p>'];
    out.push(table('width:100%;', [[
      td('width:50%; text-align:right; vertical-align:top; background-color:' + k.panel + '; border-right:3pt solid ' + k.accent + '; padding:12pt 14pt;', rel),
      td('width:50%; text-align:right; vertical-align:top; background-color:' + k.panel + '; padding:12pt 14pt;', [
        p('font-size:8.5pt; color:' + k.slate + ';', x(d.contact.fa)), p('font-size:9pt; font-weight:bold; color:' + k.accent + ';', x(d.contact.email))])
    ]]));
    return out.join('\n\n');
  };
  R.PAGE_BREAK = '<div style="page-break-after:always"></div>';

  /* The running head and foot of a handbook's body pages in PDF and DOCX, as Kelk's custom header/footer HTML
     (Kelk's CSS subset; {page} and {pages} are Kelk's fields; the cover has neither). Start cell: the Persian
     title, end cell: the English one, a thin line in the series' cover color under both. */
  R.pageFrame = function (files, id) {
    const ser = R.series(id[0]), hb = (ser.handbooks || []).find(h => h.id === id), A = files.C00A, C = files.C00;
    if (!hb || !A || !A.cover || !C || !C.cover) return null;
    const k = Object.assign({}, A.cover.neutral, A.cover.series[id[0]]), word = C.cover.seriesWord[id[0]];
    const x = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const cell = (align, text) => '<td style="width:50%;text-align:' + align + ';padding:0 0 3pt 0;font-size:8.5pt;color:' + k.muted +
      ';border-bottom:0.75pt solid ' + k.accent + '"><p>' + x(text) + '</p></td>';
    return {
      header: '<table style="width:100%"><tr>' + cell('right', 'جزوهٔ ' + word.fa + ' ' + hb.n + ' · ' + hb.title.fa) +
        cell('left', word.en + ' ' + hb.n + ' · ' + hb.title.en) + '</tr></table>',
      footer: '<p style="text-align:center;font-size:8.5pt;color:' + k.muted + '">صفحهٔ {page} از {pages}</p>'
    };
  };

  /* ═════════════ C00S ═════════════ */
  R.schema = function (files) {
    const D = files.C00S, ctx = makeCtx(files, 'C00S'), out = [];
    out.push(authorHeader(files, D));
    out.push(h(1, D.title));
    D.intro.forEach(p => out.push(I(ctx, p)));
    out.push('نماد فیلد: `name` اجباری · `name?` اختیاری · `[T]` آرایه‌ای از T · `{fa,en}` شیء دوزبانه.');
    D.entities.forEach(e => {
      out.push(h(2, { fa: e.fa, en: e.name }));
      out.push(table(['فیلد', 'شرح'], e.fields.map(f => ['`' + f[0] + '`', I(ctx, f[1])])));
    });
    out.push(h(2, { fa: 'پوشش فایل', en: 'File Envelope' }));
    out.push(I(ctx, D.envelope.text));
    out.push(quoteBlock(D.envelope.lines.map(l => '`' + l + '`')));
    out.push(I(ctx, D.envelope.limit));
    return { md: out.join('\n\n') + '\n', warnings: ctx.warnings };
  };

  /* ═════════════ G00 / P00 ═════════════ */
  /* ── بازنویسی آوایی (D-022) ── ARPAbet ← نگاشت P00 ← بازنویسی؛ و قالب‌بندی بازنویسی دستی */
  const PRON_CACHE = new WeakMap();
  R.pronMap = function (files) {
    const P = files.P00; if (!P) return null;
    if (PRON_CACHE.has(P)) return PRON_CACHE.get(P);
    const V = {}, RC = {};
    (P.vowels || []).forEach(v => v.arpa.forEach(a => { const t = a.split(' '); if (t.length === 2) RC[t[0] + ' ' + t[1]] = v.key; else V[a] = v.key; }));
    const m = { V, RC, C: P.consonants || {} }; PRON_CACHE.set(P, m); return m;
  };
  R.respellParts = function (files, arpa) {       // ← [{text, stress}] یا خطا
    const M = R.pronMap(files); if (!M) throw new Error('P00 بار نشده');
    const sylls = arpa.split('.');
    return sylls.map((sy, si) => {
      const ph = sy.trim().split(/\s+/).filter(Boolean); const out = []; let stress = null, nuclei = 0;
      const after = (sylls[si + 1] || '').trim().split(/\s+/)[0] || '';
      for (let i = 0; i < ph.length; i++) {
        const p = ph[i], base = p.replace(/[012]$/, ''), dig = /[012]$/.test(p) ? p.slice(-1) : null;
        if (M.V[base] != null) {
          nuclei++; stress = dig || '0';
          const nx = ph[i + 1];
          if (nx && M.RC[base + ' ' + nx] != null) { out.push(['V', M.RC[base + ' ' + nx]]); i++; continue; }
          out.push(['V', M.V[base]]);
        } else if (M.C[base] != null) {
          let sym = M.C[base];
          if (/^E[NLM]$/.test(base)) { nuclei++; stress = stress || dig || '0'; }
          if (base === 'NG' && /^(K|G)$/.test(ph[i + 1] || (i === ph.length - 1 ? after : ''))) sym = 'n';
          out.push(['C', sym]);
        } else throw new Error('واج ناشناخته: ' + p);
      }
      if (nuclei !== 1) throw new Error('هجا باید یک هسته داشته باشد: ' + sy.trim());
      const closed = out.length && out[out.length - 1][0] === 'C';
      const text = out.map(([k, x]) => k === 'V' && closed && (x === 'ih' || x === 'eh') ? x[0] : x).join('');
      return { text, stress };
    });
  };
  R.respell = function (files, arpa) {
    const parts = R.respellParts(files, arpa);
    const prim = parts.findIndex(x => x.stress === '1');
    if (parts.length > 1 && (prim < 0 || parts.filter(x => x.stress === '1').length !== 1)) throw new Error('یک تکیهٔ اصلی لازم است');
    return parts.map((x, k) => k === prim ? '**' + x.text.toUpperCase() + '**' : (x.stress === '2' && k < prim ? x.text[0].toUpperCase() + x.text.slice(1) : x.text)).join('-');
  };
  R.rsFormat = text => text.split('-').map(sy => (/^[A-Z]+$/.test(sy) && (sy.length > 1 || !/[a-z]/.test(text.replace(sy, '')))) ? '**' + sy + '**' : sy).join('-');

  /* قواعد سری تلفظ — ثبت‌های ساختاری P00؛ فهرست درس‌ها از کاتالوگ */
  R.pconventions = function (files, id) {
    const D = files[id], ctx = makeCtx(files, id), out = [];
    const T = x => x ? bi(x) : '';
    const lnum = lid => { const l = R.lessonEntry(lid); return l ? String(l.n) : lid; };
    out.push(authorHeader(files, D));
    out.push(h(1, D.title));
    (D.intro || []).forEach(p => out.push(I(ctx, p)));
    out.push(h(2, { fa: 'سطر سری در سربرگ', en: 'Series Line' }));
    out.push(D.seriesLine.fa + '\n\n' + D.seriesLine.en);
    out.push(h(2, { fa: 'هفت اصل', en: 'Seven Principles' }));
    out.push(table(['#', 'اصل', 'پیامد'], D.principles.map(x => [String(x.n), '**' + T(x.title) + '**', I(ctx, x.text)])));
    const CAT = R.series('P').handbooks || [];
    out.push(h(2, { fa: 'جزوه‌ها و مسیر جفت‌شده', en: 'Handbooks & Paired Path' }));
    out.push('فهرست جزوه‌ها و درس‌ها فقط در کاتالوگ `registry.js` تعریف می‌شود؛ این جدول از همان ساخته شده.');
    out.push(table(['Id', 'عنوان', 'سطح', 'درس‌ها', 'همتای گرامر'], CAT.map(b => { const L = b.lessons || []; return ['`' + b.id + '`', T(b.title), b.level, L.length ? L[0].n + ' تا ' + L[L.length - 1].n : '—', '`' + b.pair + '`']; })));
    const rungT = id => { const r = (D.rungs || []).find(x => x.id === id); return r ? r.title.fa : id; };
    CAT.filter(b => (b.lessons || []).length).forEach(b => {
      out.push(h(3, { fa: b.id + ' — ' + b.title.fa, en: b.title.en }));
      out.push(table(['درس', 'عنوان', 'پله', 'دام', 'کد'], b.lessons.map(l => [String(l.n), T(l.title), rungT(l.rung), (l.pitfalls || []).map(x => '`' + x + '`').join(' ') || '—', (l.codes || []).map(x => '`' + x + '`').join(' ') || '—'])));
    });
    out.push(h(2, { fa: 'کلید واکه‌ها', en: 'Vowel Key' }));
    out.push(I(ctx, D.keyIntro));
    out.push(table(['نشانه', 'لنگر', 'همتای نزدیک در فارسی', 'ARPAbet'], D.vowels.map(v => ['`' + v.key + '`', '*' + v.anchor + '*', v.fa ? 'نزدیک — ' + v.fa : '**ندارد**', v.arpa.map(a => '`' + a + '`').join(' · ')])));
    out.push(I(ctx, D.consonantNote));
    out.push(h(2, { fa: 'دام‌ها', en: 'Pitfalls' }));
    out.push(I(ctx, D.pitfallsIntro));
    const PR = D.priorities, DT = D.diffTypes;
    out.push(table(['کد', 'دام', 'نوع تفاوت', '✗', '✓', 'تولید', 'شناخت', 'درس'], D.pitfalls.map(x => ['`' + x.id + '`', T(x.title), DT[x.type] || x.type, '✗ ' + I(ctx, x.wrong), '✓ ' + I(ctx, x.right), PR[x.production], PR[x.recognition], x.lessons.map(lnum).join('، ')])));
    out.push(h(2, { fa: 'کدهای پدیده', en: 'Phenomenon Codes' }));
    out.push(I(ctx, D.codesIntro));
    out.push(table(['کد', 'پدیده', 'درس'], D.codes.map(c => ['`' + c.id + '`', T(c.title), c.lessons.map(lnum).join('، ')])));
    out.push(h(2, { fa: 'اسکلت درس', en: 'Lesson Skeleton' }));
    if (D.skeleton) {
      const C = files.C00, st = { required: 'ثابت', optional: 'اختیاری' };
      out.push(I(ctx, D.skeletonIntro));
      out.push(table(['ترتیب', 'نشان', 'بلوک', 'وضعیت', 'کِی'], D.skeleton.map(sk => { const b = C.blocks.find(x => x.id === sk.block) || { emoji: '?', title: { fa: sk.block, en: '' } }; return [String(sk.num), b.emoji, T(b.title), st[sk.status] + (sk.derived ? ' · ساختنی' : ''), sk.when || '—']; })));
      out.push(h(3, { fa: 'تفاوت با اسکلت گرامر', en: 'Differences from the Grammar Skeleton' }));
    } else out.push('همان بلوک‌های گرامر، با این تفاوت‌ها:');
    out.push(table(['بلوک', 'وضعیت', 'Lucide'], D.blocks.map(b => [b.emoji + ' ' + T(b.title), b.status, b.lucide === '—' ? '—' : b.lucide.split(' · ').map(x => '`' + x + '`').join(' · ')])));
    out.push(h(3, { fa: 'بندهای تمرین', en: 'Exercise Bands' }));
    out.push('ترتیب بندها از شنیدن به گفتن است (اصل 7).');
    out.push(table(['بند', 'نوع', 'کار', 'پاسخ‌نامه'], D.bands.map(b => [b.label, T(b.title), I(ctx, b.text), b.key === true ? 'دارد' : b.key === 'sample' ? 'نمونه‌پاسخ' : '**ندارد**'])));
    out.push(h(2, { fa: 'پرامپت‌ها', en: 'Prompts' }));
    D.prompts.forEach(x => out.push('**`' + x.id + '` — ' + T(x.title) + '.** ' + I(ctx, x.text)));
    out.push(h(2, { fa: 'چهار ابزار', en: 'Four Tools' }));
    out.push(table(['ابزار', 'کار'], D.tools.map(t => [T(t.title), I(ctx, t.text)])));
    if (D.vocA1) {
      out.push(h(2, { fa: 'واژگان', en: 'Vocabulary' }));
      out.push(I(ctx, D.vocIntro));
      out.push('**فهرست پایه — Base List:** ' + D.vocA1.map(v => '*' + v.en + '* (' + v.fa + ')').join(' · '));
    }
    if (D.diagnostic) {
      out.push(h(2, { fa: 'آزمون تشخیصی', en: 'Diagnostic' }));
      out.push(I(ctx, D.diagnosticIntro));
      out.push(derived(ctx, { derived: 'pDiagnostic' }));
    }
    if (D.soundMap) {
      out.push(h(2, { fa: 'نگاشت بلوک‌های 🔊 گرامر', en: 'Grammar Sound-Note Map' }));
      out.push(I(ctx, D.soundMapIntro));
      out.push(derived(ctx, { derived: 'pSoundMap' }));
    }
    out.push(h(2, { fa: 'قاعده‌ها', en: 'Rules' }));
    out.push(rules(ctx, D.rules));
    out.push(checklist(ctx, [D.rules]));
    return { md: out.join('\n\n') + '\n', warnings: ctx.warnings };
  };

  R.conventions = function (files, id) {
    const D = files[id], C = files.C00, ctx = makeCtx(files, id), out = [];
    if (D && D.series === 'P') return R.pconventions(files, id);
    out.push(authorHeader(files, D));
    out.push(h(1, D.title));
    D.intro.forEach(p => out.push(I(ctx, p)));

    const CAT = R.series(D.series).handbooks || [];
    if (CAT.length) {
      out.push(h(2, { fa: 'جزوه‌ها', en: 'The Handbooks' }));
      out.push('فهرست جزوه‌ها و درس‌ها فقط در کاتالوگ `registry.js` تعریف می‌شود؛ این جدول از همان ساخته شده.');
      out.push(table(['Id', 'فایل', 'عنوان', 'سطح', 'درس‌ها'], CAT.map(b => ['`' + b.id + '`', '`' + b.out + '`', 'جزوهٔ ' + (D.series === 'G' ? 'گرامر ' : 'تلفظ ') + b.n + ': ' + b.title.fa + ' — ' + (D.series === 'G' ? 'Grammar' : 'Pronunciation') + ' Handbook ' + b.n + ': ' + b.title.en, b.level, b.lessons.length ? b.lessons[0].n + ' تا ' + b.lessons[b.lessons.length - 1].n : '—'])));
      out.push(rules(ctx, D.naming));
    }
    if (D.topics) {
      out.push(h(2, { fa: 'مبحث‌های مارپیچ', en: 'Spiral Topics' }));
      out.push(I(ctx, D.topicsIntro));
      const all = []; CAT.forEach(hb => hb.lessons.forEach(l => all.push(l)));
      out.push(table(['Id', 'مبحث', 'Lucide', 'درس‌ها'], D.topics.map(t => ['`' + t.id + '`', bi(t.title), '`' + t.lucide + '`', all.filter(l => l.topics.some(x => x.id === t.id)).map(l => l.topics.find(x => x.id === t.id).stage === 'intro' ? '**' + l.n + '**' : String(l.n)).join('، ')])));
      out.push('ستاره یعنی درسی که مبحث در آن معرفی می‌شود.');
    }
    if (D.skeleton) {
      out.push(h(2, { fa: 'اسکلت درس', en: 'Lesson Skeleton' }));
      out.push(I(ctx, D.skeletonIntro));
      const st = { required: 'ثابت', optional: 'اختیاری' };
      out.push(table(['ترتیب', 'نشان', 'بلوک', 'وضعیت', 'کِی'], D.skeleton.map((s, i) => {
        const b = C.blocks.find(x => x.id === s.block) || { emoji: '?', title: { fa: s.block, en: '' } };
        return [i + 1, b.emoji, bi(b.title), st[s.status] + (s.derived ? ' · ساختنی' : ''), s.when || '—'];
      })));
    }
    if (D.blockRules) { out.push(h(2, { fa: 'قواعد بلوک‌ها', en: 'Block Rules' })); out.push(rules(ctx, D.blockRules)); }
    if (D.stress) {
      out.push(h(2, { fa: 'نشانه‌گذاری تکیه', en: 'Stress Marking' }));
      out.push(I(ctx, D.stressIntro)); out.push(rules(ctx, D.stress));
    }
    if (D.verbForms) {
      out.push(h(2, { fa: 'پنج صورت فعل', en: 'The Five Verb Forms' }));
      out.push(I(ctx, D.verbFormsIntro));
      out.push(table(['صورت', 'نمونه', 'همتای فارسی', 'کاربرد'], D.verbForms.map(v => [
        v.n + ': ' + bi(v.title), '*' + v.example + '*', v.faAnalog,
        v.uses.map(u => u.fa + (u.lessons.length ? ' (' + u.lessons.map(l => resolveRef(ctx, 'lesson', l)).join('، ') + ')' : '')).join('<br>')
      ])));
      out.push(rules(ctx, D.verbFormRules));
    }
    if (D.structures) {
      out.push(h(2, { fa: 'دامنهٔ ساختار', en: 'Structure Scope' }));
      (D.scopeIntro || []).forEach(p => out.push(I(ctx, p)));
      const lessonLabel = id => resolveRef(ctx, 'lesson', id);
      const topicT = id => { const t = (D.topics || []).find(x => x.id === id); return t ? t.title.fa : id; };
      out.push(table(['Id', 'ساختار', 'از درس', 'مبحث', 'نمونه'], D.structures.map(x => ['`' + x.id + '`', bi(x.title), lessonLabel(x.lesson), topicT(x.topic), '*' + x.ex + '*'])));
      if (D.chunks && D.chunks.length) {
        out.push(h(3, { fa: 'تکه‌های مجاز', en: 'Allowed Chunks' }));
        out.push(I(ctx, D.chunksIntro));
        out.push(table(['Id', 'تکه', 'از درس', 'پوشش', 'نمونه', 'یادداشت'], D.chunks.map(c => ['`' + c.id + '`', '*' + c.en + '*', lessonLabel(c.since), joinList((c.covers || []).map(x => '`' + x + '`')), '*' + c.ex + '*', c.note || '—'])));
      }
      out.push(rules(ctx, D.scopeRules));
    }
    if (D.structure) {
      out.push(h(2, { fa: 'ساختار جزوه', en: 'Handbook Structure' }));
      out.push(I(ctx, D.structureIntro));
      const U = { header: 'سربرگ و نوار پیشرفت', title: 'عنوان (H1)', diagram: 'نقشهٔ جزوه', sections: 'بخش‌ها', start: 'قبل از شروع', prereq: 'سیاههٔ پیش‌نیاز', codes: 'کدهای دام', newMarker: 'نشان تازه 📈', lessons: 'درس‌ها', review: '◆ مرور', pitfallIndex: 'نمایهٔ دام‌ها', reviewTracker: 'جدول مرور', simplified: 'چه چیزی هنوز نگفته‌ایم', lookingBack: 'نگاه به عقب', whereNext: 'از اینجا به بعد', verbFormsMap: 'نقشهٔ پنج صورت فعل', appendices: 'ضمیمه‌ها' };
      out.push(table(['جزوه', 'ترتیب واحدها'], D.structure.map(s => ['`' + s.handbook + '`', s.units.map(u => U[u] || u).join(' ← ')])));
      out.push(h(3, { fa: 'ضمیمه‌ها', en: 'Appendices' }));
      out.push(table(['Id', 'عنوان', 'ساختنی', 'منبع'], D.appendices.map((a, i) => ['`' + a.id + '`', C.ordinals.sequence[i] + ': ' + bi(a.title), a.derived ? 'بله' : 'دستی', a.from || '—'])));
      out.push(rules(ctx, D.unitRules));
    }
    out.push(checklist(ctx, [D.naming, D.blockRules, D.stress, D.verbFormRules, D.scopeRules, D.unitRules]));
    return { md: out.join('\n\n') + '\n', warnings: ctx.warnings };
  };


  /* ═════════════ جزوه‌ها (G01–G05، P01–P05) ═════════════ */
  function walk(o, fn) { if (Array.isArray(o)) o.forEach(x => walk(x, fn)); else if (o && typeof o === 'object') { fn(o); Object.values(o).forEach(v => walk(v, fn)); } }
  R.index = function (files) {            // نقشهٔ Id بندها به حرف، و رجیستری واژه‌ها
    const seq = files.C00.ordinals.sequence, bands = {}, vocab = {}, pits = {};
    SECS = {};
    Object.values(files).filter(f => f.kind === 'handbook').forEach(f => { let k = 0; (f.units || []).forEach(u => { if (u.type === 'section') SECS[u.id] = '0.' + (++k); }); });
    Object.values(files).filter(f => f.kind === 'handbook').forEach(f => (f.units || []).forEach(u => {
      if (u.type === 'lesson') walk(u, o => { if (o.pitfalls) o.pitfalls.forEach(p => { if (!pits[p.id]) pits[p.id] = Object.assign({ lessons: [], file: f.id }, p); if (!pits[p.id].lessons.includes(u.n)) pits[p.id].lessons.push(u.n); }); });
      let k = 0;
      walk(u, o => { if (o.band) bands[o.band.id] = { letter: seq[k++], unit: u.id }; if (o.words) o.words.forEach(w => { if (w.id && !vocab[w.id]) vocab[w.id] = w; }); });
    }));
    return { bands, vocab, pits };
  };
  R.bandLetter = (ctx, id) => ctx.idx && ctx.idx.bands[id] ? ctx.idx.bands[id].letter : null;

  const fence = lines => '```prompt\n' + lines.join('\n') + '\n```';
  const GUIDE = [['what', 'این پرامپت چه می‌کند؟'], ['give', 'تو چه باید بدهی؟'], ['output', 'خروجی چه شکلی است؟']];
  const htitle = t => t.raw != null ? t.raw : bi(t);
  function rel(w) {
    const p = [];
    if (w.syn && w.syn.length) p.push('= ' + w.syn.join(', '));
    if (w.ant && w.ant.length) p.push('↔ ' + w.ant.join(', '));
    return w.relRaw != null ? w.relRaw : (p.length ? p.join(' · ') : '—');
  }
  function keyRows(ctx, bands) {
    const rows = [];
    bands.forEach(b => {
      const L = R.bandLetter(ctx, b.id);
      const push = (q, a, w) => rows.push([rows.length && rows[rows.length - 1].band === b.id ? '' : L, q, a, w, b.id]);
      const tag = r => { r.band = r[4]; return r; };
      if (b.keyRaw) { b.keyRaw.a.forEach((a, k) => { push((b.items[k] ? (k + 1) + '- ' + b.items[k].q : ''), a, b.keyRaw.why[k] || ''); tag(rows[rows.length - 1]); }); return; }
      if (b.sample) { b.sample.forEach((a, k) => { push(k ? '' : 'نمونه‌پاسخ' + (b.sampleNote ? ' — ' + b.sampleNote : ''), a, (b.sampleWhy || [])[k] || ''); tag(rows[rows.length - 1]); }); return; }
      const its = b.items || [];
      if (!its.length || !its.every(i => i.a)) return;
      its.forEach((i, k) => { push((k + 1) + '- ' + i.q + (i.pit ? ' ' + i.pit.map(c => '`' + c + '`').join(' ') : ''), i.a.join(' / ') + (i.accept && i.accept.length ? ' — یا ' + i.accept.join(' · ') : ''), i.why != null ? i.why : ((b.keyWhyRaw || [])[k] || '')); tag(rows[rows.length - 1]); });
    });
    return rows.map(r => r.slice(0, 4));
  }
  function keyTable(ctx, unit) {
    const bands = []; walk(unit, o => { if (o.band) bands.push(o.band); });
    const K = ctx.files.C00.answerKey;
    return table(K.head.fa, keyRows(ctx, bands).map(r => r.map(c => I(ctx, c))));
  }
  function nodes(ctx, list, unit) { return (list || []).map(n => node(ctx, n, unit)).filter(x => x !== '').join('\n\n'); }
  function node(ctx, n, unit) {
    const C = ctx.files.C00;
    if (n.p != null) return I(ctx, n.p);
    if (n.h) return '#'.repeat(n.lvl) + ' ' + (n.num ? n.num + '. ' : '') + I(ctx, htitle(n.h));
    if (n.table) return table(n.table.head.map(c => I(ctx, c)), n.table.rows.map(r => r.map(c => I(ctx, c))));
    if (n.quote) return n.quote.map(l => l === '' ? '>' : '> ' + I(ctx, l)).join('\n');
    if (n.ol) return n.ol.map((x, k) => (k + 1) + '. ' + I(ctx, x)).join('\n');
    if (n.ul) return n.ul.map(x => '- ' + I(ctx, x)).join('\n');
    if (n.hr) return '---';
    if (n.prompt) {
      const p = n.prompt;
      if (p.ref === 'master' || /^addendum:/.test(p.ref || '')) {
        const g = GUIDE.filter(([k]) => p[k] != null).map(([k, lab]) => '> **' + lab + '** ' + I(ctx, p[k]));
        const lines = p.ref === 'master' ? C.prompts.master.en : C.prompts.addenda[p.ref.split(':')[1]].en;
        return fence(lines) + (g.length ? '\n\n' + g.join('\n>\n') : '');
      }
      const pat = C.prompts.patterns.find(x => x.id === p.pattern);
      const out = ['**' + p.pattern + ' — ' + (pat ? pat.name.en : '?') + '**', fence(p.en)];
      const g = GUIDE.filter(([k]) => p[k] != null).map(([k, lab]) => '> **' + lab + '** ' + I(ctx, p[k]));
      if (g.length) out.push(g.join('\n>\n'));
      return out.join('\n\n');
    }
    if (n.pitfalls) return table(['کد', 'غلط', 'درست', 'چرا'], n.pitfalls.map(x => ['`' + x.id + '`', I(ctx, x.wrong), I(ctx, x.right), I(ctx, x.why)]));
    if (n.words) {
      const cols = n.cols || ['Word', 'معنی', 'مترادف / متضاد'];
      return table(cols, n.words.map(w => {
        const e = w.ref ? Object.assign({}, ctx.idx.vocab[w.ref] || (ctx.warnings.push('واژهٔ ناشناخته: ' + w.ref), { en: w.ref, fa: '?' }), w) : w;
        if (w.ref && ('syn' in w || 'ant' in w) && !('relRaw' in w)) delete e.relRaw;   // جایگزینی کامل ستون مترادف و متضاد
        if (cols[1] !== 'معنی') return [I(ctx, e.en), I(ctx, e.form || ''), I(ctx, e.fa)];
        return [I(ctx, e.en), I(ctx, e.fa), I(ctx, cols[2] === 'مترادف / متضاد' ? rel(e) : (e.note || ''))];
      }));
    }
    if (n.band) {
      const b = n.band, L = R.bandLetter(ctx, b.id);
      const out = ['#### ' + L + ': ' + b.title.fa + (b.title.en ? ' — ' + b.title.en : '')];
      if (b.intro) out.push(nodes(ctx, b.intro, unit));
      if (b.items && b.items.length) out.push(b.items.map((it, k) => (k + 1) + '. ' + I(ctx, it.q) + (it.pit ? ' ' + it.pit.map(c => '`' + c + '`').join(' ') : '')).join('\n'));
      if (b.after) out.push(nodes(ctx, b.after, unit));
      return out.join('\n\n');
    }
    if (n.key) return '### 🗝️ پاسخ‌نامه — Answer Key\n\n' + keyTable(ctx, unit);
    if (n.example) {
      const e = n.example, L = C.register.labels, parts = [];
      if (e.faSpoken) parts.push('«' + I(ctx, e.faSpoken) + '» (' + L.faSpoken.fa + ')');
      if (e.fa) parts.push('«' + I(ctx, e.fa) + '»' + (e.faSpoken ? ' (' + L.faFormal.fa + ')' : ''));
      let line = parts.join(' · ');
      if (e.en) line += (line ? ' ← ' : '') + '*' + e.en + '*' + (e.register === 'informal' ? ' (' + L.enInformal.fa + ')' : '');
      if (e.note) line += ' — ' + I(ctx, e.note);
      return line;
    }
    if (n.derived) return derived(ctx, n, unit);
    ctx.warnings.push('گرهٔ ناشناخته در ' + (unit ? unit.id : '?') + ': ' + Object.keys(n).join(','));
    return '';
  }
  /* ── محتوای ساختنی: از رجیستری‌ها و رکوردها، نه دستی ── */
  const lessonsCell = ns => ns.join('، ');
  function pitRow(ctx, p) { return ['`' + p.id + '`', I(ctx, p.short || p.wrong), lessonsCell(p.lessons)]; }
  function derived(ctx, n, unit) {
    const C = ctx.files.C00, G0 = ctx.files.G00 || {}, idx = ctx.idx, out = [];
    const byCode = (a, b) => parseInt(a.id.slice(2), 10) - parseInt(b.id.slice(2), 10);
    switch (n.derived) {
      case 'pKey': {
        const P = ctx.files.P00;
        return table(['نشانه', 'مثل', 'همتای نزدیک در فارسی'], P.vowels.map(v => ['`' + v.key + '`', '*' + v.anchor + '*', v.fa ? v.fa : '**ندارد** — از صفر بساز']));
      }
      case 'pKeyPrompt': {
        const P = ctx.files.P00;
        const vow = P.vowels.map(v => v.key + ' ' + v.anchor.split(',')[0].trim()).join(', ');
        return fence(['Respelling key (American English): hyphens split syllables; the stressed syllable is in CAPITALS.',
          'Vowels: ' + vow + '. Use i and e (not ih, eh) in syllables that end in a consonant.',
          'Consonants as in English, plus th (think), dh (this), sh (she), zh (vision), ch (chair), j (jump), ng (sing), y (yes). Never c, q or x.',
          'Examples: water = WAH-der, about = uh-BOWT, city = SIH-dee, business = BIZ-nis.']);
      }
      case 'pPriority': {
        const P = ctx.files.P00, PR = P.priorities, rank = { critical: 0, important: 1, secondary: 2, none: 3 };
        const list = P.pitfalls.slice().sort((a, b) => rank[a.production] - rank[b.production] || rank[a.recognition] - rank[b.recognition]);
        return table(['دام', 'برای گفتن', 'برای شنیدن'], list.map(x => ['`' + x.id + '` ' + x.title.fa, PR[x.production], PR[x.recognition]]));
      }
      case 'pPitfalls': {
        const P = ctx.files.P00, DT = P.diffTypes;
        return table(['کد', 'دام', 'نوع تفاوت', '✗', '✓', 'درس'], P.pitfalls.map(x => ['`' + x.id + '`', x.title.fa, DT[x.type], '✗ ' + I(ctx, x.wrong), '✓ ' + I(ctx, x.right), x.lessons.map(l => String(lessonNumber(l))).join('، ')]));
      }
      case 'pPaired': {
        const S = R.series('P').handbooks || [];
        return table(['جزوهٔ تلفظ', 'پله', 'درس‌ها', 'کنار جزوهٔ گرامر'], S.map(b => { const L = b.lessons || []; const rungs = Array.from(new Set(L.map(l => l.rung))).map(r => ((ctx.files.P00.rungs || []).find(x => x.id === r) || { title: { fa: r } }).title.fa); return ['**' + b.n + '** — ' + b.title.fa, rungs.join('، ') || '—', L.length ? L[0].n + ' تا ' + L[L.length - 1].n : 'بدون درس', 'جزوهٔ ' + parseInt(b.pair.slice(1), 10)]; }));
      }
      case 'pDiagnostic':
        return table(['جفت', 'کلمه‌ها', 'دام'], ctx.files.P00.diagnostic.map((d, k) => [String(k + 1), d.words.map(w => '*' + w + '*').join(' · '), '`' + d.pit + '`']));
      case 'pCodes':
        return table(['کد', 'پدیده', 'درس'], ctx.files.P00.codes.map(c => ['`' + c.id + '`', c.title.fa + ' — ' + c.title.en, c.lessons.map(l => String(lessonNumber(l))).join('، ')]));
      case 'pSoundMap':
        return table(['درس گرامر', 'موضوع بلوک 🔊', 'درس تلفظ'], ctx.files.P00.soundMap.map(m => [resolveRef(ctx, 'lesson', m.g), I(ctx, m.fa), m.p.map(l => resolveRef(ctx, 'lesson', l)).join('، ')]));
      case 'pTools':
        return table(['ابزار', 'چه می‌سنجد'], ctx.files.P00.tools.map(t => ['**' + t.title.fa + '**', I(ctx, t.text)]));
      case 'pBlocks':
        return table(['بلوک', 'در این سری'], ctx.files.P00.blocks.map(b => [b.emoji + ' ' + b.title.fa, b.status]));
      case 'pBands':
        return table(['بند', 'کار', 'پاسخ‌نامه'], ctx.files.P00.bands.map(b => [b.label + ' — ' + b.title.fa, I(ctx, b.text), b.key === true ? 'دارد' : b.key === 'sample' ? 'نمونه‌پاسخ' : 'ندارد']));
      case 'contrastTypes':
        return table(['نوع', 'چه اتفاقی می‌افتد', 'خطای حاصل', 'نمونه'], C.contrastTypes.map(c => ['**' + c.title.fa + '**', I(ctx, c.happensL || c.happens), c.error, I(ctx, c.learnerExample || c.example)]));
      case 'glossary':
        return table(['اصطلاح', 'معادل‌های رایج', 'انتخاب ما'], C.glossary.filter(t => t.series.includes('G') && t.alt.length && !t.hideInTable).map(t => [t.en, [t.fa].concat(t.alt).join('، '), '**' + t.fa + '**']));
      case 'promptPatterns':
        return table(['الگو', 'مهارت', 'کارکرد'], C.prompts.patterns.filter(p => p.series.includes('G')).map(p => ['**' + p.id + ' — ' + p.name.en + '**', p.skillFa || p.skill, p.job]));
      case 'pitfallIndex': {
        const list = Object.values(idx.pits).filter(p => p.file === n.scope).sort(byCode);
        return table(['کد', 'دام', 'درس'], list.map(p => pitRow(ctx, p)));
      }
      case 'pitfallAppendix': {
        const all = Object.values(idx.pits).sort(byCode);
        C.contrastTypes.forEach(c => {
          const list = all.filter(p => p.source === 'SRC.transfer' && p.contrast === c.id);
          if (!list.length) return;
          out.push('### نوع ' + c.n + ': ' + c.title.fa + ' — ' + c.title.en);
          out.push(I(ctx, c.happensL || c.happens) + '. راهبرد: **' + c.strategy + '.**');
          out.push(table(['کد', 'دام', 'درس'], list.map(p => pitRow(ctx, p))));
        });
        const dev = all.filter(p => p.source === 'SRC.developmental');
        const D = C.pitfallSources.find(x => x.id === 'SRC.developmental');
        out.push('### خطاهای رشدی — Developmental Errors');
        out.push(I(ctx, D.learner || D.text));
        out.push(table(['کد', 'دام', 'درس'], dev.map(p => pitRow(ctx, p))));
        return out.join('\n\n');
      }
      case 'vocabThemes': {
        const lex = Object.values(idx.vocab), where = {};
        Object.values(ctx.files).filter(f => f.kind === 'handbook').forEach(f => (f.units || []).forEach(u => { if (u.type === 'lesson') walk(u, o => { if (o.words) o.words.forEach(w => { const id = w.id || w.ref; (where[id] = where[id] || []).includes(u.n) || where[id].push(u.n); }); }); }));
        (C.themes || []).forEach(t => {
          const list = lex.filter(w => w.theme === t.id).sort((a, b) => a.en.toLowerCase().localeCompare(b.en.toLowerCase()));
          if (!list.length) return;
          out.push('### ' + bi(t.title));
          out.push(table(['Word', 'معنی', 'مترادف / متضاد', 'درس'], list.map(w => [w.en, w.fa, rel(w), lessonsCell(where[w.id] || [])])));
        });
        return out.join('\n\n');
      }
      case 'promptLibrary': {
        const found = [];
        Object.values(ctx.files).filter(f => f.kind === 'handbook').forEach(f => (f.units || []).forEach(u => walk(u, o => { if (o.prompt && o.prompt.pattern) found.push({ u, p: o.prompt }); })));
        C.prompts.patterns.filter(p => p.series.includes('G')).forEach(pt => {
          const list = found.filter(x => x.p.pattern === pt.id);
          if (!list.length) return;
          out.push('### ' + pt.id + ': ' + pt.name.fa + ' — ' + pt.name.en);
          list.forEach(x => { out.push('**' + (x.u.type === 'lesson' ? 'درس ' + x.u.n : htitle(x.u.title)) + '**'); out.push(fence(x.p.en)); });
        });
        return out.join('\n\n');
      }
      case 'codesNote': {
        const list = Object.values(idx.pits).filter(p => p.file === n.scope).sort(byCode);
        return 'هر دام فارسی یک کد ثابت دارد. دام‌هایی که در این جزوه معرفی می‌شوند: ' + joinList(list.map(p => '`' + p.id + '`')) + ' — روی هم ' + list.length + ' دام. کدها **شناسه** هستند، نه ترتیب: کد کوچک‌تر لزوماً در درس زودتری نمی‌آید. فهرست کامل این جزوه در نمایهٔ پایانش است، و نمایهٔ همهٔ دام‌ها در ضمیمهٔ [[file:G05]].'.replace(/\[\[file:(G0\d)\]\]/, (m, f) => resolveRef(ctx, 'file', f));
      }
      case 'prereq': {
        const ser = R.catalog().find(s => (s.handbooks || []).some(h => h.id === n.scope));
        const hbs = ser.handbooks, i = hbs.findIndex(h => h.id === n.scope), prev = hbs[i - 1];
        const ls = (prev && prev.lessons) || [];
        const t = table(['#', 'بساز', 'اگر نتوانستی'], ls.map((l, k) => [String(k + 1), '«' + l.check.fa + '»', resolveRef(ctx, 'lesson', l.id)]));
        return t + '\n\n**پاسخ‌ها:** ' + ls.map((l, k) => (k + 1) + '- *' + l.check.en + '*').join(' · ');
      }
      case 'reviewTracker': {
        const e = R.hbEntry(n.scope);
        return table(['درس', 'تاریخ یادگیری', 'مرور 1', 'مرور 2', 'مرور 3'], (e.lessons || []).map(l => [l.n + ' — ' + l.title.fa, '', '', '', '']));
      }
      case 'ladderMap': {
        const hbs = (R.series('G').handbooks || []).filter(h => h.ladder);
        return table(['جزوه', 'تمرکز اصلی', 'چه چیزی می‌سازی'], hbs.map(h => [resolveRef(ctx, 'file', h.id), h.ladder.focus, h.ladder.builds]));
      }
      case 'handbookTable': {
        const hbs = R.series('G').handbooks || [];
        return table(['جزوه', 'نام', 'درس‌ها', 'سطح'], hbs.map(h => [String(h.n), bi(h.title), h.lessons.length ? h.lessons[0].n + ' تا ' + h.lessons[h.lessons.length - 1].n : '—', h.level]));
      }
      case 'lessonList': {
        (R.series('G').handbooks || []).filter(h => h.lessons.length).forEach(h => {
          out.push('**' + resolveRef(ctx, 'file', h.id) + ': ' + h.title.fa + ' — ' + h.level + '**');
          out.push(table(['درس', 'موضوع', 'تفاوت اصلی با فارسی'], h.lessons.map(l => [String(l.n), I(ctx, l.title.fa), I(ctx, l.contrast)]).concat([['◆', 'مرور', '']])));
        });
        return out.join('\n\n');
      }
      case 'lessonAnatomy': {
        const st = s => s.handbooks ? 'از جزوهٔ ' + parseInt(s.handbooks[0].slice(1), 10) + ' به بعد' : (s.status === 'required' ? 'ثابت' : 'اختیاری');
        return table(['شماره', '', 'بخش', 'چه‌کار می‌کند', ''], (G0.skeleton || []).map((sk, i) => { const b = C.blocks.find(x => x.id === sk.block); return ['x.' + (sk.num || i + 1), b.emoji, bi(b.title), b.jobL || b.job, st(sk)]; }));
      }
      case 'verbForms': {
        const V = G0.verbForms || [];
        if (n.mode === 'three') {
          const three = V.filter(v => ['VF.base', 'VF.past', 'VF.pp'].includes(v.id));
          return table(['صورت', 'go', 'eat', 'see', 'همتای فارسی'], three.map(v => ['**' + v.title.fa + '** — ' + v.title.en, '*' + v.examples.go + '*', '*' + v.examples.eat + '*', '*' + v.examples.see + '*', v.faAnalogShort || v.faAnalog]));
        }
        return table(['صورت', 'نمونه', 'کاربرد'], V.map(v => ['**' + v.title.fa + '** — ' + v.title.en, '*' + v.example + '*',
          v.uses.map(u => I(ctx, u.fa) + (u.lessons.length ? ' (' + u.lessons.map(l => resolveRef(ctx, 'lesson', l)).join('، ') + ')' : '')).join('<br>')]));
      }
    }
    ctx.warnings.push('محتوای ساختنی ناشناخته: ' + n.derived);
    return '';
  }


  /* ═════════════ تصویرها: سربرگ، نوار پیشرفت، نقشهٔ جزوه ═════════════ */
  const xesc = t => String(t).replace(/\*/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const b64 = s => (typeof Buffer !== 'undefined') ? Buffer.from(s, 'utf8').toString('base64') : btoa(unescape(encodeURIComponent(s)));
  R.img = (alt, svg) => '![' + alt + '](data:image/svg+xml;base64,' + b64(svg) + ')';
  function pal(files) { const A = files.C00A; if (A && A.colors) { const m = {}; A.colors.forEach(c => m[c.id] = c.hex); return m; } return { ink: '#1E2A2F', accent: '#1F6F8B', muted: '#5F6F74', paper: '#F3F6F5', line: '#D3DCDB', G: '#1F6F8B', P: '#8A4B9B', done: '#9DBFCB', future: '#E4EAE9' }; }
  const FONT = 'Vazirmatn, sans-serif';
  const T = (x, y, txt, size, fill, weight, anchor) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-family="' + FONT + '" font-size="' + size + '"' + (weight ? ' font-weight="' + weight + '"' : '') + ' fill="' + fill + '">' + xesc(txt) + '</text>';

  R.progressSvg = function (files, D) {
    const c = pal(files), ser = R.series(D.series), hbs = ser.handbooks || [], N = hbs.length, col = c[D.series] || c.accent;
    const W = 640, Hh = 74, gap = 6, segW = (W - 40 - gap * (N - 1)) / N;
    let g = '<rect width="' + W + '" height="' + Hh + '" rx="12" fill="' + c.paper + '"/>';
    hbs.forEach((h, i) => {
      const x = W - 20 - (i + 1) * segW - i * gap;                 // از راست به چپ
      const fill = h.n < D.n ? c.done : h.n === D.n ? col : c.future;
      g += '<rect x="' + x + '" y="14" width="' + segW + '" height="16" rx="5" fill="' + fill + '"/>';
      g += T(x + segW / 2, 50, h.n === D.n ? 'جزوهٔ ' + h.n : String(h.n), h.n === D.n ? 14 : 12, h.n === D.n ? c.ink : c.muted, h.n === D.n ? 700 : 0);
    });
    g += T(W / 2, 68, (ser.title ? ser.title.fa : '') + ' — جزوهٔ ' + D.n + ' از ' + N, 11, c.muted);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '">' + g + '</svg>';
  };

  R.diagramSvg = function (files, D) {
    const c = pal(files), ser = R.series(D.series), col = c[D.series] || c.accent;
    const hbs = (ser.handbooks || []).filter(h => h.kind === 'lessons');
    const cw = 210, gap = 16, top = 92, rowH = 34, W = 40 + hbs.length * cw + (hbs.length - 1) * gap;
    const overview = D.hbKind === 'foundations';
    const maxL = Math.max.apply(null, hbs.map(h => (overview || h.n === D.n) ? h.lessons.length : 2));
    const Hh = top + maxL * rowH + 70;
    let g = '<rect width="' + W + '" height="' + Hh + '" rx="14" fill="#FFFFFF" stroke="' + c.line + '"/>';
    const f = (ser.handbooks || []).find(h => h.kind === 'foundations');
    const fx = 20, fw = W - 40;
    g += '<rect x="' + fx + '" y="14" width="' + fw + '" height="30" rx="8" fill="' + (overview ? col : c.done) + '"/>';
    g += T(W / 2, 34, f ? 'جزوهٔ ' + f.n + ': ' + f.title.fa + ' — نقشه، قراردادها و نگاه تقابلی' : '', 14, '#FFFFFF', 700);
    hbs.forEach((h, i) => {
      const x = W - 20 - (i + 1) * cw - i * gap, cur = overview || h.n === D.n, past = !overview && h.n < D.n;
      const head = cur ? col : past ? c.done : c.future, ink = cur || past ? '#FFFFFF' : c.muted;
      g += '<rect x="' + x + '" y="54" width="' + cw + '" height="30" rx="8" fill="' + head + '"' + (!cur && !past ? ' stroke="' + c.line + '" stroke-dasharray="4 3"' : '') + '/>';
      g += T(x + cw / 2, 74, 'جزوهٔ ' + h.n + ': ' + h.title.fa + (past ? ' ✓' : ''), 13, ink, 700);
      if (cur) {
        h.lessons.forEach((l, k) => {
          const y = top + k * rowH;
          g += '<rect x="' + (x + 6) + '" y="' + y + '" width="' + (cw - 12) + '" height="' + (rowH - 6) + '" rx="6" fill="' + c.paper + '" stroke="' + c.line + '"/>';
          const t = ('درس ' + l.n + ': ' + l.title.fa.replace(/\*/g, ''));
          g += T(x + cw / 2, y + 19, t.length > 30 ? t.slice(0, 29) + '…' : t, 12, c.ink);
        });
      } else {
        const y = top;
        g += '<rect x="' + (x + 6) + '" y="' + y + '" width="' + (cw - 12) + '" height="' + (2 * rowH - 6) + '" rx="6" fill="' + (past ? c.paper : '#FFFFFF') + '" stroke="' + c.line + '"' + (past ? '' : ' stroke-dasharray="4 3"') + '/>';
        g += T(x + cw / 2, y + 24, 'درس‌های ' + h.lessons[0].n + ' تا ' + h.lessons[h.lessons.length - 1].n, 12, c.muted);
        g += T(x + cw / 2, y + 46, past ? 'پشت سر گذاشته‌ای' : 'در راه', 11, c.muted);
      }
      if (h.ladder) {
        g += T(x + cw / 2, Hh - 36, 'نردبان: ' + h.ladder.focus, 12, cur ? col : c.muted, cur ? 700 : 0);
        g += T(x + cw / 2, Hh - 18, h.level, 11, c.muted);
      }
      if (i < hbs.length - 1) g += '<path d="M' + (x - 2) + ' 69 l-10 0" stroke="' + c.muted + '" stroke-width="2" marker-end="url(#ar)"/>';
    });
    const defs = '<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="' + c.muted + '"/></marker></defs>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + Hh + '" width="' + W + '" height="' + Hh + '">' + defs + g + '</svg>';
  };

  /* نوار پیشرفت به‌صورت جدول: █ تمام‌شده · ▓ جاری · ░ جلوتر (رنگ‌ها در C00A.palette.progress) */
  R.progressTable = function (files, D) {
    const hbs = R.series(D.series).handbooks || [];
    const bar = h => h.n < D.n ? '█████ ✓' : h.n === D.n ? '**▓▓▓▓▓ ◀**' : '░░░░░';
    return table(hbs.map(h => h.n === D.n ? '**جزوهٔ ' + h.n + '**' : 'جزوهٔ ' + h.n), [hbs.map(bar)]);
  };
  R.headerMd = function (files, D) {
    const A = files.C00A, H = files.C00.header, s = R.seriesLine(files, D.series);
    const out = [];
    if (A && A.svgs.logo) out.push(R.img(A.svgs.logo.alt, A.svgs.logo.svg));
    out.push('**' + bi(H.brand) + '**');
    out.push('**' + bi(H.title) + '**');
    out.push('*' + H.tagline.fa + ' — ' + H.tagline.en + '*');
    out.push(s.fa); out.push(s.en);
    if (R.release()) out.push(R.release());
    out.push(R.progressTable(files, D));
    return out.join('\n\n');
  };
  /* نقشهٔ جزوه به‌صورت جدول: یک ستون برای هر جزوه؛ ستون جزوهٔ جاری درس‌به‌درس، بقیه یک سطر؛ سطر آخر پلهٔ نردبان */
  R.diagramTable = function (files, D) {
    const hbs = R.series(D.series).handbooks || [], overview = D.hbKind === 'foundations';
    const full = h => overview ? h.kind === 'lessons' : h.n === D.n;
    const rows = Math.max(1, ...hbs.filter(full).map(h => h.lessons.length));
    const head = hbs.map(h => (h.n === D.n ? '**' : '') + 'جزوهٔ ' + h.n + ': ' + h.title.fa + (h.n === D.n ? '**' : ''));
    const body = [];
    for (let r = 0; r < rows; r++) body.push(hbs.map(h => {
      if (full(h)) { const l = h.lessons[r]; return l ? (h.n === D.n ? '**' : '') + 'درس ' + l.n + ': ' + I(makeCtx(files, D.id), l.title.fa) + (h.n === D.n ? '**' : '') : ''; }
      if (r) return '';
      if (h.kind === 'foundations') return 'نقشه، قراردادها و نگاه تقابلی' + (h.n < D.n ? ' ✓' : '');
      return 'درس‌های ' + h.lessons[0].n + ' تا ' + h.lessons[h.lessons.length - 1].n + ' — ' + (h.n < D.n ? 'پشت سر گذاشته‌ای ✓' : 'در راه');
    }));
    body.push(hbs.map(h => h.ladder ? 'نردبان: ' + h.ladder.focus + ' · ' + h.level : (h.kind === 'foundations' ? 'پیش از درس 1' : '')));
    return table(head, body);
  };
  R.diagramMd = function (files, D) {
    const cap = D.hbKind === 'foundations' ? '*نقشهٔ کل سری ' + (D.series === 'P' ? 'تلفظ' : 'گرامر') + ': هر ستون یک جزوه.*' : '*نقشهٔ این جزوه: ستون جزوهٔ ' + D.n + ' درس‌به‌درس؛ بقیهٔ جزوه‌ها خلاصه.*';
    return R.diagramTable(files, D) + '\n\n' + cap;
  };

  /* پیش‌نمایش نشان‌ها */
  R.assets = function (files) {
    const A = files.C00A, ctx = makeCtx(files, 'C00A'), out = [authorHeader(files, A), h(1, A.title)];
    out.push(I(ctx, A.intro || ''));
    const wh = l => (l || []).join(' · ');
    if (A.colors) {
      out.push(h(2, { fa: 'رنگ‌ها', en: 'Colors' }));
      out.push('کد رنگ‌ها متن است، نه رنگ؛ Markdown رنگ منتقل نمی‌کند. پیش‌نمایش رنگی در زبانهٔ «نشان‌ها و رنگ‌ها»ی build.html است.');
      out.push(table(['Id', 'نام', 'کد', 'کاربرد', 'کجا'], A.colors.map(c => ['`' + c.id + '`', bi(c.title), '`' + c.hex + '`', I(ctx, c.use), wh(c.where)])));
    }
    if (A.fonts) {
      out.push(h(2, { fa: 'قلم‌ها', en: 'Fonts' }));
      out.push(table(['قلم', 'کاربرد', 'کجا', 'یادداشت'], A.fonts.map(f => [f.family, f.use, wh(f.where), f.note || '—'])));
    }
    if (A.cover) {
      out.push(h(2, { fa: 'رنگ‌های جلد', en: 'Cover Colors' }));
      out.push(I(ctx, A.coverIntro || ''));
      const keys = ['dark', 'hero', 'accent', 'light', 'number', 'title', 'soft', 'current'], ss = Object.keys(A.cover.series);
      out.push(table(['نقش'].concat(ss.map(x => '`' + x + '`')), keys.map(k => ['`' + k + '`'].concat(ss.map(x => '`' + A.cover.series[x][k] + '`')))
        .concat([['`steps`'].concat(ss.map(x => A.cover.series[x].steps.map(c => '`' + c + '`').join(' ')))])));
      out.push(table(['خنثی', 'رنگ'], Object.entries(A.cover.neutral).map(([k, v]) => ['`' + k + '`', '`' + v + '`'])));
    }
    out.push(h(2, { fa: 'نشان‌های ثابت', en: 'Fixed Marks' }));
    Object.entries(A.svgs).forEach(([k, v]) => { out.push('### `' + k + '`'); out.push(R.img(v.alt, v.svg)); if (v.note) out.push(I(ctx, v.note)); });
    const G = R.series('G'); const d = Object.assign({ series: 'G', n: 2, hbKind: 'lessons' }, (G.handbooks || [])[1] || {});
    if (d.title) {
      out.push(h(2, { fa: 'جدول‌های ساختنی', en: 'Generated Tables' }));
      out.push(h(3, { fa: 'نوار پیشرفت', en: 'Progress Bar' }));
      out.push(I(ctx, A.progressIntro || ''));
      out.push(R.progressTable(files, d));
      if (A.progress) out.push(table(['Id', 'وضعیت', 'نویسه', 'رنگ متن', 'پررنگ', 'یادداشت'], A.progress.map(p => ['`' + p.id + '`', bi(p.title), '`' + p.glyph + '`', '`' + p.hex + '`', p.bold ? 'بله' : '—', I(ctx, p.note || '—')])));
    }
    if (A.handoff) {
      out.push(h(2, { fa: 'پس از تبدیل', en: 'After Conversion' }));
      out.push('آنچه Markdown منتقل نمی‌کند و باید در مقصد اعمال شود:');
      out.push(table(['Id', 'کجا', 'کار'], A.handoff.map(x => ['`' + x.id + '`', wh(x.where), I(ctx, x.text)])));
    }
    return { md: out.join('\n\n') + '\n', warnings: ctx.warnings };
  };

  function unitHeading(ctx, u, series) {
    if (u.type === 'lesson') return '## درس ' + u.n + ': ' + bi(u.title);
    if (u.type === 'section') return '## ' + secNumber(u.id) + ' ' + htitle(u.title);
    if (u.type === 'review') return '## ◆ ' + htitle(u.title);
    return '## ' + htitle(u.title);
  }
  /* H4 درون بلوک‌های درس شمارهٔ یک‌قسمتی می‌گیرند؛ بندهای تمرین حرف الفبا را نگه می‌دارند */
  function numberH4(list) {
    let k = 0;
    return (list || []).map(n => (n.h && n.lvl === 4) ? Object.assign({}, n, { num: ++k }) : n);
  }
  function topicTrail(ctx, u) {
    const G0 = ctx.files.G00 || {}, all = [];
    (R.series('G').handbooks || []).forEach(h => (h.lessons || []).forEach(l => all.push(l)));
    const me = all.find(l => l.id === u.id); if (!me) return '';
    const lines = [];
    (me.topics || []).forEach(t => {
      const tp = (G0.topics || []).find(x => x.id === t.id); if (!tp) return;
      const before = all.filter(l => l.n < me.n && l.topics.some(x => x.id === t.id)).map(l => resolveRef(ctx, 'lesson', l.id));
      const after = all.filter(l => l.n > me.n && l.topics.some(x => x.id === t.id)).map(l => resolveRef(ctx, 'lesson', l.id));
      if (!before.length && !after.length) return;
      lines.push('> **' + tp.title.fa + '** — ' + [before.length ? 'پیش‌تر: ' + before.join('، ') : 'از اینجا شروع می‌شود', after.length ? 'ادامه: ' + after.join('، ') : 'اینجا کامل می‌شود'].join(' · '));
    });
    return lines.length ? '**در مسیر مارپیچ — On the Spiral**\n\n' + lines.join('\n>\n') : '';
  }
  R.handbook = function (files, id) {
    const D = files[id], C = files.C00, G0 = files[D.series + '00'] || {}, ctx = makeCtx(files, id);
    ctx.idx = R.index(files);
    const pos = {}; (G0.skeleton || []).forEach((sk, i) => pos[sk.block] = sk.num || (i + 1));
    const out = [];
    // the cover carries the brand, the title, the series and the release: the handbook opens with its H1 (D-046)
    const sname = D.series === 'G' ? ['گرامر', 'Grammar'] : ['تلفظ', 'Pronunciation'];
    out.push('# جزوهٔ ' + sname[0] + ' ' + D.n + ': ' + D.title.fa + ' — ' + sname[1] + ' Handbook ' + D.n + ': ' + D.title.en);
    if (D.intro && D.intro.length) out.push(nodes(ctx, D.intro));
    out.push(R.diagramMd(files, D));
    (D.units || []).forEach(u => {
      out.push('---');
      out.push(unitHeading(ctx, u, D.series));
      if (u.type === 'lesson') {
        u.blocks.forEach(b => {
          const reg = C.blocks.find(x => x.id === b.block);
          if (!reg) { ctx.warnings.push('بلوک ناشناخته: ' + b.block); return; }
          out.push('### ' + u.n + '.' + (pos[b.block] || '?') + ' ' + reg.emoji + ' ' + reg.title.fa + (b.subtitle ? ': ' + I(ctx, b.subtitle) : '') + ' — ' + reg.title.en);   /* زیرعنوان فارسی کنار عنوان فارسی؛ بخش انگلیسی فقط انگلیسی (D-033) */
          if (b.block === 'key') out.push(keyTable(ctx, u));
          else if (b.content && b.content.length) out.push(nodes(ctx, numberH4(b.content), u));
          if (b.block === 'sound' && files.P00 && files.P00.soundMap) {        // G.SND.03: پیوند ساختنی به درس تلفظ (D-032)
            const m = files.P00.soundMap.find(x => x.g === u.id);
            if (m) out.push('> 🔗 **در جزوهٔ تلفظ:** ' + resolveRef(ctx, m.p.length > 1 ? 'lessons' : 'lesson', m.p.join(',')) + ' — همین پدیده با کلید بازنویسی.');
          }
          if (b.block === 'rule') { const tr = topicTrail(ctx, u); if (tr) out.push(tr); }
        });
      } else if (u.content && u.content.length) out.push(nodes(ctx, u.content, u));
    });
    return { md: R.homographs(files, out.filter(x => x !== '').join('\n\n')) + '\n', warnings: ctx.warnings };
  };

  /* واژهٔ هم‌نگاشت: اولین بار در هر فایل با اِعراب و معادل ساده */
  R.homographs = function (files, md) {
    const list = (files.C00.homographs || []);
    const FA = '\u0600-\u06FF\u200c';
    const segs = md.split(/(```[\s\S]*?```)/);
    list.forEach(h => {
      const re = new RegExp('(^|[^' + FA + '])(' + h.word + ')(?![' + FA + '])');
      for (let i = 0; i < segs.length; i++) {
        if (segs[i].startsWith('```')) continue;
        const lines = segs[i].split('\n'); let done = false;
        for (let j = 0; j < lines.length; j++) {
          if (/^#{1,2} /.test(lines[j])) continue;
          const parts = lines[j].split(/(`[^`]*`)/);
          for (let k = 0; k < parts.length; k++) {
            if (/^`/.test(parts[k])) continue;
            if (re.test(parts[k])) { parts[k] = parts[k].replace(re, (m, a) => a + h.voweled + ' (' + h.alt.join('، ') + ')'); done = true; break; }
          }
          lines[j] = parts.join('');
          if (done) break;
        }
        segs[i] = lines.join('\n');
        if (done) break;
      }
    });
    return segs.join('');
  };

  /* فهرست تخت فایل‌ها از registry نسخهٔ 2 */
  R.flat = function (reg) {
    const out = [];
    (reg.bible || []).forEach(f => out.push(Object.assign({ status: 'ready' }, f)));
    (reg.conventions || []).forEach(f => out.push(Object.assign({ status: 'ready' }, f)));
    (reg.catalog || []).forEach(s => (s.handbooks || []).forEach(h => out.push({ id: h.id, kind: 'handbook', paths: h.paths, out: h.out, status: h.status || s.status || 'ready', series: s.series })));
    (reg.references || []).forEach(f => out.push(Object.assign({ status: 'ready', out: '' }, f)));
    if (reg.baseline) out.push({ id: 'BASE', kind: 'baseline', path: reg.baseline.path, out: '', status: 'ready' });
    return out;
  };
  /* ── کاتالوگ ── */
  R.catalog = () => (root.EFL && root.EFL.registry && root.EFL.registry.catalog) || [];
  R.series = sid => R.catalog().find(s => s.series === sid) || { handbooks: [] };
  R.hbEntry = id => { for (const s of R.catalog()) { const h = (s.handbooks || []).find(x => x.id === id); if (h) return Object.assign({ series: s.series }, h); } return null; };
  R.hbOfLesson = (files, lid) => { for (const s of R.catalog()) for (const h of (s.handbooks || [])) if ((h.lessons || []).some(l => l.id === lid)) return h; return null; };
  R.lessonEntry = lid => { for (const s of R.catalog()) for (const h of (s.handbooks || [])) { const l = (h.lessons || []).find(x => x.id === lid); if (l) return l; } return null; };

  /* قطعه‌های یک جزوه را سرهم می‌کند و عنوان و شمارهٔ درس‌ها را از کاتالوگ می‌گذارد */
  R.assemble = function (EFLroot) {
    const parts = (EFLroot.parts || []).slice().sort((a, b) => a.file < b.file ? -1 : a.file > b.file ? 1 : a.part - b.part);
    parts.forEach(p => { if (p.meta) EFLroot.files[p.file] = Object.assign({}, p.meta, { units: [] }); });
    parts.forEach(p => { const f = EFLroot.files[p.file]; if (f) f.units = f.units.concat(p.units); });
    Object.values(EFLroot.files).filter(f => f && f.kind === 'handbook').forEach(f => {
      const e = R.hbEntry(f.id); if (!e) return;
      f.n = e.n; f.title = e.title; f.level = e.level; f.series = e.series; f.hbKind = e.kind;
      f.units.forEach(u => { if (u.type === 'lesson') { const l = R.lessonEntry(u.id); if (l) { u.n = l.n; u.title = l.title; } } });
    });
  };

  R.render = function (files, entry) {
    if (entry.kind === 'core') return R.core(files);
    if (entry.kind === 'schema') return R.schema(files);
    if (entry.kind === 'assets') return R.assets(files);
    if (entry.kind === 'conventions') return R.conventions(files, entry.id);
    if (entry.kind === 'handbook') {
      if (!files[entry.id]) return { md: '', warnings: ['داده‌های این جزوه بار نشد.'] };
      const r = R.handbook(files, entry.id), cover = R.cover(files, entry.id);     // C.COV.01: cover, break, the handbook
      return cover ? Object.assign({}, r, { md: cover + '\n\n' + R.PAGE_BREAK + '\n\n' + r.md }) : r;
    }
    if (entry.kind === 'reference') return { md: '', warnings: [] };              // دادهٔ مرجع بیرونی؛ سند Markdown ندارد
    return { md: '', warnings: ['رندرکنندهٔ این نوع هنوز ساخته نشده: ' + entry.kind] };
  };

  root.EFLRender = R;
})(typeof window !== 'undefined' ? window : globalThis);
