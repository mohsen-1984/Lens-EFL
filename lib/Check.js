/* lib/Check.js — EFLCheck — the checker: every rule over the data. No DOM; shared by build.html and tools/ (Node). */
/* ═════════════ Checker — وارسی داده ═════════════
 * هر خطا با Id قاعده و Id رکورد گزارش می‌شود. بدون وابستگی به DOM.
 */
(function (root) {
  const K = {};
  const FA = '\u0600-\u06FF';
  const UNIT = new Set(['lesson', 'section', 'review', 'prose', 'appendix']);
  const isFa = s => new RegExp('[' + FA + ']').test(s);
  const SKIP_KEYS = new Set(['id', 'lucide', 'pattern', 'type', 'block', 'lvl', 'kind', 'series', 'file', 'path', 'paths', 'out', 'status',
    'version', 'release', 'updated', 'sign', 'sequence', 'bad', 'ref', 'pit', 'contrast', 'source', 'theme', 'pos', 'emoji', 'n', 'rank', 'key', 'heading', 'derived', 'handbooks', 'lessons', 'check', 'severity', 'area', 'detect', 'match', 'covers', 'since', 'topic', 'lesson', 'practiceKeys', 'skipKeys', 'exemptUnits', 'promptPatterns', 'promptTerms', 'fromHandbook', 'pronTests', 'consonants', 'diagnostic']);

  /* همهٔ رشته‌های متنی، با نشانی */
  function strings(file, visit) {
    const fid = file.id;
    (function walk(o, ctx, keyName) {
      if (typeof o === 'string') { visit(o, ctx, keyName); return; }
      if (Array.isArray(o)) { o.forEach(x => walk(x, ctx, keyName)); return; }
      if (!o || typeof o !== 'object') return;
      let c = ctx;
      if (o.id && typeof o.id === 'string') c = Object.assign({}, ctx, { rec: o.id });
      if (o.type === 'lesson' || o.type === 'section' || o.type === 'review' || o.type === 'prose') c = Object.assign({}, c, { unit: o.id });
      if (o.block) c = Object.assign({}, c, { blk: o.block });
      for (const [k, v] of Object.entries(o)) { if (!SKIP_KEYS.has(k)) walk(v, c, k); }
    })(file, { file: fid }, '');
  }
  const noCode = s => s.replace(/``.*?``/g, 'X').replace(/`[^`]*`/g, 'X');
  const italics = s => (noCode(s).replace(/\*\*/g, '').match(/\*[^*]+\*/g) || []).map(x => x.slice(1, -1));
  const plainFa = s => noCode(s).replace(/\*\*/g, '').replace(/\*[^*]*\*/g, 'X');     // متن بدون انگلیسی ایتالیک و کد
  const excerpt = (s, i, w = 36) => { i = Math.max(0, i || 0); return (i > w ? '…' : '') + s.slice(Math.max(0, i - w), i + w).replace(/\n/g, ' ') + (s.length > i + w ? '…' : ''); };

  function make(files) {
    const R = { issues: [], byConstruction: [] };
    R.waived = 0;
    R.add = (rule, sev, where, msg, text) => {
      const w = K.waivers;
      if (w && ((where.rec && w[where.rec] && w[where.rec].has(rule)) || (where.unit && w[where.unit] && w[where.unit].has(rule)))) { R.waived++; return; }
      R.issues.push({ rule, sev, file: where.file || '', unit: where.unit || '', rec: where.rec || '', msg, text: text || '' });
    };
    return R;
  }
  /* ── the cover (C.COV.*): a handbook's Markdown opens with an HTML cover in Kelk's subset, then the page-break line on
     its own, then the rest. K.coverOf(md) and K.cover(html) return [{ rule, msg, text }]; tests/cover.test.js feeds
     them broken covers to show each rule fires. ── */
  const BREAK = '<div style="page-break-after:always"></div>';
  const COVER_CSS = new Set(['text-align', 'vertical-align', 'color', 'background-color', 'font-size', 'font-weight', 'font-style',
    'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'width']);
  K.coverOf = function (md) {
    const i = md.indexOf('\n\n' + BREAK + '\n\n');
    if (!/^<table[\s>]/.test(md) || i < 0 || /^#/m.test(md.slice(0, i)))
      return [{ rule: 'C.COV.01', msg: 'جزوه با جلد و سپس سطر شکست صفحه شروع نمی‌شود', text: md.slice(0, 60) }];
    return K.cover(md.slice(0, i));
  };
  K.cover = function (html) {
    const out = [], add = (rule, msg, text) => out.push({ rule, msg, text: String(text || '').slice(0, 80) });
    // styles: only the subset; widths in %, colors as hex
    (html.match(/<(\w+)\b[^>]*\bstyle\s*=\s*"([^"]*)"/g) || []).forEach(tag => {
      const name = tag.match(/^<(\w+)/)[1].toLowerCase(), style = tag.match(/style\s*=\s*"([^"]*)"/)[1];
      if (/^(tr|thead|tbody|tfoot)$/.test(name)) add('C.COV.02', 'سبک روی <' + name + '>', style);
      style.split(';').map(d => d.trim()).filter(Boolean).forEach(d => {
        const k = d.slice(0, d.indexOf(':')).trim().toLowerCase(), v = d.slice(d.indexOf(':') + 1).trim();
        if (d.indexOf(':') < 0 || !COVER_CSS.has(k)) { add('C.COV.02', 'ویژگی بیرون از زیرمجموعهٔ Kelk: ' + k, d); return; }
        if (k === 'width' && !/^\d+(\.\d+)?%$/.test(v)) add('C.COV.02', 'عرض باید درصد باشد', d);
        if (/color|^border/.test(k)) {
          const colors = v.match(/#[0-9a-f]+\b|\b(rgb|rgba|hsl|hsla)\(|\b(red|blue|green|white|black|gray|grey|navy|teal|gold|orange|yellow|purple)\b/gi) || [];
          colors.filter(c => !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c)).forEach(c => add('C.COV.02', 'رنگ باید hex باشد', d));
          if (/color/.test(k) && !colors.length) add('C.COV.02', 'رنگ باید hex باشد', d);
        }
      });
    });
    // no nested table, no <div> (the page break comes after the cover, on its own line)
    let depth = 0, deepest = 0;
    (html.match(/<\/?table\b/gi) || []).forEach(t => { depth += t[1] === '/' ? -1 : 1; deepest = Math.max(deepest, depth); });
    if (deepest > 1) add('C.COV.02', 'جدول تودرتو', '');
    (html.match(/<div\b[^>]*>/gi) || []).forEach(t => add('C.COV.02', '<div> در جلد', t));
    // one line, one language: no Persian line with an English word in it
    (html.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || []).forEach(p => {
      const t = p.replace(/<[^>]*>/g, '').replace(/&[a-z]+;/gi, ' ');
      if (new RegExp('[' + FA + ']').test(t) && /[A-Za-z]{2,}/.test(t)) add('C.COV.03', 'فارسی و انگلیسی در یک خط', t);
    });
    // pictures with a width
    (html.match(/<img\b[^>]*>/gi) || []).forEach(t => { if (!/\bwidth\s*=\s*"?\d/.test(t)) add('C.COV.04', 'تصویر بی‌عرض', t.slice(0, 40)); });
    return out;
  };

  function walkObj(o, fn, ctx) {
    if (Array.isArray(o)) { o.forEach(x => walkObj(x, fn, ctx)); return; }
    if (!o || typeof o !== 'object') return;
    let c = ctx;
    if (UNIT.has(o.type) && o.id) c = Object.assign({}, ctx, { unit: o.id });
    fn(o, c);
    Object.values(o).forEach(v => walkObj(v, fn, c));
  }

  K.run = function (files, render) {
    K.waivers = {};
    Object.values(files).forEach(f => f && walkObj(f, o => { if (o.allow && o.id) K.waivers[o.id] = new Set(o.allow); }, {}));
    const R = make(files), C = files.C00;
    const fileList = Object.values(files).filter(f => f && f.id && f.kind);
    const handbooks = fileList.filter(f => f.kind === 'handbook');
    const G = handbooks.filter(f => f.series === 'G');

    /* C.REG.05: واحدی که برچسب محاوره را دست‌کم یک‌بار می‌دهد، در بقیهٔ رشته‌هایش ساکت است (g-3) */
    const regLabeled = new Set(); handbooks.forEach(f => (f.units || []).forEach(u => { const j = JSON.stringify(u); if (/\b(gonna|wanna|gotta)\b/i.test(j) && /محاوره/.test(j)) regLabeled.add(u.id); }));
    /* ── تایپوگرافی و نشانه‌گذاری روی همهٔ رشته‌ها ── */
    const termAlts = [];
    (C.glossary || []).forEach(t => (t.alt || []).forEach(a => { if (!K.AMBIGUOUS.has(a) && a.length > 3) termAlts.push({ alt: a, term: t }); }));
    fileList.filter(f => f.kind !== 'assets').forEach(f => strings(f, (s, w, key) => {
      let m;
      const doc = f.kind !== 'handbook';      // سندهای قاعده عمداً از نمونه‌های غلط نام می‌برند
      if (!doc && (m = /[۰-۹٠-٩]/.exec(s))) R.add('C.TYP.01', 'error', w, 'رقم فارسی یا عربی', excerpt(s, m.index));
      if (!doc && (m = /[كيى]/.exec(s))) R.add('C.TYP.02', 'error', w, 'حرف عربی ' + m[0], excerpt(s, m.index));
      if ((m = /[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff\u00a0]/.exec(s))) R.add('C.TYP.04', 'error', w, 'نویسهٔ نامرئی U+' + m[0].charCodeAt(0).toString(16).toUpperCase(), excerpt(s, m.index));
      const pf = plainFa(s);
      if (!doc && (m = new RegExp('(^|[\\s«(])(ن?می) [' + FA + ']').exec(pf))) R.add('C.TYP.03', 'warn', w, 'پیشوند «می» با فاصلهٔ کامل', excerpt(pf, m.index));
      if ((m = new RegExp('[' + FA + '] (ها|های|هایی|ام|ای|اید|ایم)(?=[\\s،.؟!»:]|$)').exec(pf))) R.add('C.TYP.03', 'warn', w, 'پسوند جدا با فاصلهٔ کامل', excerpt(pf, m.index));
      if ((m = new RegExp('[' + FA + '»], [' + FA + '«]').exec(pf))) R.add('C.TYP.05', 'error', w, 'ویرگول لاتین در متن فارسی', excerpt(pf, m.index));
      if ((m = new RegExp('[' + FA + ']\\?').exec(pf))) R.add('C.TYP.05', 'error', w, 'علامت سؤال لاتین در متن فارسی', excerpt(pf, m.index));
      italics(s).forEach(it => { if (/[؟،؛]/.test(it) && !isFa(it)) R.add('C.TYP.05', 'error', w, 'نشانهٔ فارسی در انگلیسی ایتالیک', it); });
      if (key === 'en' && /[«»،؛؟]/.test(s)) R.add('C.TYP.05', 'error', w, 'نشانهٔ فارسی در متن انگلیسی', s);
      if ((m = /(?:[A-Za-z][*`)]*|`[^`\u0600-\u06FF]+`[*)]*|\[\[(?:pron|rs|rsx):[^\]]*\]\][*`)]*)، (?=[*(]*(?:`[^`\u0600-\u06FF]+`|[A-Za-z]|\[\[(?:pron|rs|rsx):))/.exec(s))) R.add('C.TYP.05', 'error', w, 'ویرگول فارسی میان دو عنصر انگلیسی؛ `, ` بنویس', excerpt(s, m.index));
      if ((m = new RegExp('[' + FA + '] +[،؛؟.!:](\\s|$)').exec(pf))) R.add('C.TYP.06', 'warn', w, 'فاصله پیش از نشانه', excerpt(pf, m.index));
      if ((m = /\b[ABC][12]\+? ?- ?[ABC][12]\b/.exec(noCode(s)))) R.add('C.TYP.08', 'warn', w, 'بازه با hyphen به‌جای en dash', excerpt(s, m.index));
      if ((m = /[^\s*(]—|—[^\s*]/.exec(noCode(s)))) R.add('C.TYP.09', 'error', w, 'em dash بدون فاصله', excerpt(s, m.index));
      if ((m = /\S·|·\S|·\s*$/.exec(noCode(s)))) R.add('C.TYP.10', 'warn', w, 'نقطهٔ وسط بی‌فاصله یا در پایان', excerpt(s, m.index));
      const uk = /\b(colour|centre|favourite|neighbour|travelled|realise|organise|theatre|metre|programme|grey|mum)\b/i;
      italics(s).forEach(it => { if (uk.test(it)) R.add('C.TYP.14', 'warn', w, 'املای بریتانیایی', it); });
      // C.MRK.*
      const nb = noCode(s);
      if ((s.replace(/``.*?``/g, '').match(/`/g) || []).length % 2) R.add('C.MRK.01', 'error', w, 'بک‌تیک جفت نیست', excerpt(s, s.indexOf('`')));
      if ((nb.match(/\*\*/g) || []).length % 2) R.add('C.MRK.01', 'error', w, 'پررنگ جفت نیست', excerpt(s, s.indexOf('**')));
      else if ((nb.replace(/\*\*/g, '').match(/\*/g) || []).length % 2) R.add('C.MRK.01', 'error', w, 'ایتالیک جفت نیست', excerpt(s, s.indexOf('*')));
      if ((m = /<\/?[a-zA-Z][^>]*>/.exec(nb))) R.add('C.MRK.02', 'error', w, 'برچسب HTML در داده', m[0]);
      if (s.includes('```')) R.add('C.MRK.03', 'error', w, 'بلوک کد در داده — فقط رندر پرامپت مجاز است', excerpt(s, s.indexOf('```')));
      (nb.match(/\[\[([a-z]+):([^\]]+)\]\]/g) || []).forEach(ref => {
        const mm = /\[\[([a-z]+):([^\]]+)\]\]/.exec(ref);
        if (!K.refExists(files, mm[1], mm[2])) R.add('C.MRK.01', 'error', w, 'ارجاع به مقصد ناموجود', ref);
      });
      // C.ID.03
      if (f.kind === 'handbook') (pf.match(/(درس(‌های)? \d+|بخش \d\.\d+|جزوهٔ \d|تمرین «[آ-ی]{1,3}»)/g) || []).forEach(x => R.add('C.ID.03', 'warn', w, 'ارجاع دستی به‌جای نشانهٔ ارجاع', x));
      // C.VOI.03 معادل غیر برگزیده
      const seenAlt = new Set();
      if (f.kind === 'handbook') termAlts.forEach(t => { if (seenAlt.has(t.alt)) return; seenAlt.add(t.alt); const i = pf.indexOf(t.alt); if (i >= 0 && !pf.includes(t.term.fa)) R.add('C.VOI.03', 'warn', w, 'معادل غیر برگزیده «' + t.alt + '» — برگزیده: «' + t.term.fa + '»', excerpt(pf, i)); });
      // C.REG.02 کسره به‌جای «ـه» در محاوره
      if (!doc && key === 'faSpoken' && /[آ-ی]ِ[.!؟]?$/.test(s)) R.add('C.REG.02', 'warn', w, 'کسره در پایان صورت محاوره — «ـه» بنویس', s);
      // C.REG.06 / G.STR.04 فقط در سری G
      if (f.series === 'G') {
        if ((m = /((تهرانی|اصفهانی|یزدی|شیرازی|مشهدی|تبریزی|کرمانی|گیلکی|بلوچی)(?![آ-ی\u200c])|(^|\s)(لهجهٔ|گویش) (?!دستوری|فارسی|انگلیسی|آمریکایی|بریتانیایی)[آ-ی]+ی(?![آ-ی]))/.exec(pf))) R.add('C.REG.06', 'warn', w, 'نام شهر یا قومیت در توصیف گونهٔ زبانی', excerpt(pf, m.index));
        if ((m = /[əɪʊʌæɑɔˈˌθðʃʒŋɚ]/.exec(s))) R.add('G.STR.04', 'error', w, 'نماد IPA در جزوهٔ گرامر', excerpt(s, m.index));
        if ((m = /\*\*[A-Z]+\*\*-(?![a-zA-Z*])/.exec(s))) R.add('G.STR.02', 'error', w, 'خط تیرهٔ اضافه بعد از تک‌هجایی', m[0]);
        (s.match(/`[^`]*`/g) || []).forEach(c => { if (c.includes('**')) R.add('G.STR.03', 'error', w, 'پررنگ در کانال متن ساده', c); });
        if ((m = /(قسمت سوم فعل|صورت سوم‌شخص)/.exec(pf)) && key !== 'alt') R.add('G.VF.01', 'warn', w, 'نام غیر رجیستری برای صورت فعل', excerpt(pf, m.index));
        if (f.kind === 'handbook' && s.includes('◆') && w.blk !== undefined) R.add('G.UNT.01', 'warn', w, '◆ بیرون از عنوان مرور', excerpt(s, s.indexOf('◆')));
      }
      // C.REG.05 صورت محاوره‌ای انگلیسی بی‌برچسب
      if ((m = /\b(gonna|wanna|gotta|ain't|kinda|y'all)\b/i.exec(s)) && !/محاوره|informal|غیررسمی|گفتار/.test(s) && !regLabeled.has(w.unit)) R.add('C.REG.05', 'info', w, 'صورت محاوره‌ای انگلیسی بدون برچسب', excerpt(s, m.index));
    }));

    /* ── ساختار، Id، ارجاع ── */
    const ids = new Map(), pitDefs = new Map(), pitUsed = new Set();
    const addId = (id, where) => { if (!id) return; if (ids.has(id)) R.add('C.ID.02', 'error', where, 'Id تکراری: ' + id + ' (اولی در ' + ids.get(id) + ')'); else ids.set(id, where.file + ' · ' + (where.unit || '')); };
    const NS = {}; (C.namespaces || []).forEach(n => NS[n.id] = new RegExp(n.pattern));
    handbooks.forEach(f => {
      addId(f.id, { file: f.id });
      walkObj(f.units, (o, c) => {
        const w = { file: f.id, unit: c.unit, rec: o.id };
        if (UNIT.has(o.type) && o.id) { addId(o.id, w); if (o.type === 'lesson' && !NS['C.NS.03'].test(o.id) && !NS['C.NS.04'].test(o.id)) R.add('C.NS.03', 'error', w, 'الگوی Id درس'); }
        if (o.band) {
          const b = o.band; addId(b.id, w);
          if (!NS['C.NS.11'].test(b.id)) R.add('C.NS.11', 'error', w, 'الگوی Id بند: ' + b.id);
          if (!b.title || !b.title.en) R.add('C.HDG.03', 'warn', { file: f.id, unit: c.unit, rec: b.id }, 'بند بدون عنوان انگلیسی', b.title && b.title.fa);
          const bt = C.bandTypes.find(t => t.id === b.type);
          if (!bt) R.add('C.BND.01', 'error', { file: f.id, unit: c.unit, rec: b.id }, 'نوع بند ناشناخته: ' + b.type);
          const hasKey = b.sample || b.keyRaw || ((b.items || []).length && b.items.every(i => i.a && i.a.length));
          if (!hasKey && !(bt && bt.key === 'none')) R.add('C.BND.02', 'error', { file: f.id, unit: c.unit, rec: b.id }, 'بند بدون پاسخ یا نمونه‌پاسخ', b.title && b.title.fa);
          if (b.sample && b.sampleWhy && b.sampleWhy.length !== b.sample.length) R.add('C.BND.03', 'error', { file: f.id, unit: c.unit, rec: b.id }, b.sample.length + ' سطر نمونه‌پاسخ، ' + b.sampleWhy.length + ' «چرا» — سطرها جابه‌جا می‌شوند؛ توضیح کلی در sampleNote', b.title && b.title.fa);
          if (b.keyRaw) R.add('C.BND.03', 'warn', { file: f.id, unit: c.unit, rec: b.id }, 'پاسخ‌نامه به اقلام جدا نشده (' + (b.items || []).length + ' قلم، ' + b.keyRaw.a.length + ' پاسخ)', b.title.fa);
          (b.items || []).forEach(it => {
            addId(it.id, { file: f.id, unit: c.unit, rec: it.id });
            if (!NS['C.NS.12'].test(it.id)) R.add('C.NS.12', 'error', { file: f.id, unit: c.unit, rec: it.id }, 'الگوی Id قلم');
            (it.pit || []).forEach(p => pitUsed.add(p));
            const wtxt = (it.why || '') + ' ' + (it.a || []).join(' ');
            (wtxt.match(/[GP]-\d\d/g) || []).forEach(p => pitUsed.add(p));
          });
          (b.keyRaw ? b.keyRaw.why : []).concat(b.sampleWhy || [], b.keyWhyRaw || []).forEach(x => (x.match(/G-\d\d/g) || []).forEach(p => pitUsed.add(p)));
        }
        if (o.pitfalls) o.pitfalls.forEach(p => {
          const prev = pitDefs.get(p.id);
          if (prev && !p.revisit && (prev.wrong !== p.wrong || prev.right !== p.right)) R.add('C.ID.02', 'warn', { file: f.id, unit: c.unit, rec: p.id }, 'یک کد دام با دو مثال متفاوت — یکی کن یا کد تازه بده', p.wrong);
          if (!prev) pitDefs.set(p.id, Object.assign({ where: { file: f.id, unit: c.unit, rec: p.id } }, p));
        });
        if (o.words) o.words.forEach(v => {
          if (v.ref) { if (!K.vocabIndex(files)[v.ref]) R.add('C.MRK.01', 'error', w, 'ارجاع واژهٔ ناموجود: ' + v.ref); return; }
          addId(v.id, { file: f.id, unit: c.unit, rec: v.id });
          if (v.theme && !(files.C00.themes || []).some(t => t.id === v.theme)) R.add('G.WB.01', 'error', { file: f.id, unit: c.unit, rec: v.id }, 'موضوع ناشناخته: ' + v.theme);
          if (!v.pos || !v.theme) R.add('G.WB.01', 'warn', { file: f.id, unit: c.unit, rec: v.id }, 'واژه بدون ' + [!v.pos && 'نوع کلمه', !v.theme && 'موضوع'].filter(Boolean).join(' و '), v.en);
          if (/-l\d\d$/.test(v.id)) R.add('G.WB.01', 'info', { file: f.id, unit: c.unit, rec: v.id }, 'واژهٔ تکراری با تعریف متفاوت — یکی‌سازی یا جداسازی معنا', v.en);
        });
        if (o.prompt && !o.prompt.ref) {
          const p = o.prompt, pw = { file: f.id, unit: c.unit, rec: p.pattern };
          if (!C.prompts.patterns.find(x => x.id === p.pattern)) R.add('C.NS.07', 'error', pw, 'الگوی پرامپت ناشناخته: ' + p.pattern);
          if (p.en.length > 6) R.add('C.PRM.01', 'warn', pw, 'پرامپت ' + p.en.length + ' سطری');
          p.en.forEach(l => { if (/\*|`/.test(l)) R.add('C.PRM.01', 'error', pw, 'Markdown درون پرامپت', l); });
          const miss = ['what', 'give', 'output'].filter(k => p[k] == null);
          if (miss.length) R.add('C.PRM.02', 'warn', pw, 'پرسش راهنما ندارد: ' + miss.join('، '));
          if (/^AI-[237]$/.test(p.pattern) && !/wait|before I try/i.test(p.en.join(' '))) R.add('C.PRM.03', 'info', pw, 'دستور صبر ندارد', p.en[p.en.length - 1]);   /* فقط الگوهایی که فراگیر اول می‌فرستد (g-3) */
        }
        if (o.h && o.h.raw != null) R.add('C.HDG.03', 'warn', w, 'زیرعنوان تک‌زبانه', o.h.raw);
        if (o.h && o.h.raw != null && /^[^\s]+ \d+ — /.test(o.h.raw)) R.add('C.TYP.11', 'warn', w, 'شماره با خط تیره به‌جای دونقطه', o.h.raw);
      }, {});
    });
    pitDefs.forEach((p, id) => {
      addId(id, p.where);
      if (/^P-/.test(id)) { /* دام تلفظ: نوع تفاوت و اولویت در P00 (P.PIT.01) */ }
      else if (!p.source) R.add('C.PIT.01', 'warn', p.where, 'دام بدون منبع (انتقالی/رشدی)' , p.wrong);
      else if (p.source === 'SRC.transfer' && !p.contrast) R.add('C.PIT.01', 'error', p.where, 'دام انتقالی بدون نوع تفاوت');
      if (!pitUsed.has(id)) R.add('C.PIT.03', 'warn', p.where, 'دام در هیچ قلم تمرینی فعال نشده', p.wrong);
    });
    const retired = new Map(((root.EFL && root.EFL.retired) || []).map(r => [r.id, r]));
    if (K.baseline) K.baseline.forEach(id => { if (!ids.has(id) && !retired.has(id)) R.add('C.ID.01', 'error', { rec: id }, 'Id منتشرشده حذف یا تغییر کرده: ' + id); });
    retired.forEach((r, id) => {
      if (ids.has(id)) R.add('C.ID.01', 'error', { rec: id }, 'Id بازنشسته دوباره به کار رفته: ' + id);
      if (r.by && !ids.has(r.by)) R.add('C.ID.01', 'warn', { rec: id }, 'جانشین Id بازنشسته پیدا نشد: ' + r.by);
    });

    /* ── قواعد سری G ── */
    const lessonsG = [];
    G.forEach(f => (f.units || []).forEach(u => { if (u.type === 'lesson') lessonsG.push([f, u]); }));
    lessonsG.forEach(([f, u], i) => {
      const w = { file: f.id, unit: u.id, rec: u.id };
      if (u.n !== i + 1 || u.id !== 'G.L' + String(i + 1).padStart(2, '0')) R.add('G.NAM.03', 'error', w, 'شماره‌گذاری پیوسته نیست: ' + u.n);
      const reg = new Set(C.blocks.map(b => b.id));
      const skel = files.G00 ? files.G00.skeleton.map(s => s.block) : [];
      let last = -1;
      u.blocks.forEach(b => {
        if (!reg.has(b.block)) R.add('C.HDG.05', 'error', w, 'بلوک ناشناخته: ' + b.block);
        const k = skel.indexOf(b.block); if (k < last) R.add('C.HDG.05', 'error', w, 'ترتیب بلوک خلاف اسکلت: ' + b.block); last = Math.max(last, k);
      });
      if (files.G00) files.G00.skeleton.filter(s => s.status === 'required' && !(s.handbooks && !s.handbooks.includes(f.id))).forEach(s => { if (!u.blocks.some(b => b.block === s.block)) R.add('C.HDG.05', 'error', w, 'بلوک اجباری غایب: ' + s.block); });
      const win = u.blocks.find(b => b.block === 'window');
      if (win && !(win.contrast && win.contrast.length)) R.add('G.WIN.01', 'warn', w, 'بلوک 🪟 فیلد نوع تفاوت ندارد');
      if (win) { const t = JSON.stringify(win.content || []); [['کسرهٔ اضافه', 'T.ezafe'], ['پی‌بست', 'T.clitic'], ['شناسه', 'T.personal-ending'], ['یای نکره', 'T.indefinite-i']].forEach(([w0, tid]) => { if (t.includes(w0) && !t.includes('[[term:' + tid + ']]')) R.add('G.WIN.03', 'info', w, 'ابزار دستور فارسی بدون ارجاع اصطلاح: ' + w0); }); }
      const bands = []; walkObj(u, o => { if (o.band) bands.push(o.band); });
      const rank = b => (C.bandTypes.find(t => t.id === b.type) || { rank: 9 }).rank;
      bands.forEach((b, k) => { if (k && rank(b) < rank(bands[k - 1])) R.add('C.BND.01', 'error', { file: f.id, unit: u.id, rec: b.id }, 'ترتیب نوع بند خلاف رتبه'); });
      const cnt = t => bands.filter(b => b.type === t).length;
      if (!bands.some(b => rank(b) === 1)) R.add('G.PRC.01', 'error', w, 'بند rank 1 ندارد');
      if (cnt('B.backtrans') !== 1) R.add('G.PRC.01', 'error', w, cnt('B.backtrans') + ' بند ترجمهٔ معکوس');
      if (cnt('B.free') !== 1) R.add('G.PRC.01', 'warn', w, cnt('B.free') + ' بند آزاد');
      bands.filter(b => b.type === 'B.backtrans').forEach(b => { const its = b.items || [], n = its.filter(i => i.pit).length; if (n * 2 < its.length) R.add('G.PRC.01', 'warn', { file: f.id, unit: u.id, rec: b.id }, 'فقط ' + n + ' از ' + its.length + ' قلم ترجمهٔ معکوس دام را فعال می‌کند'); its.filter(i => !i.pit && !i.why && !/\*\(/.test(i.q)).forEach(i => R.add('G.PRC.01', 'warn', { file: f.id, unit: u.id, rec: i.id }, 'قلم کنترل بدون راهنما یا «چرا»', i.q)); });
      const sc = u.blocks.find(b => b.block === 'selfcheck');
      const ol = sc && (sc.content || []).find(n => n.ol);
      if (!ol || ol.ol.length !== 5) R.add('G.SLF.01', 'error', w, 'خودسنجی ' + (ol ? ol.ol.length : 0) + ' قلمی');
      const ai = u.blocks.find(b => b.block === 'ai');
      const np = ai ? (ai.content || []).filter(n => n.prompt).length : 0;
      if (np < 1 || np > 2) R.add('G.AI.01', 'warn', w, np + ' پرامپت در بلوک 🤖');
      const snd = u.blocks.find(b => b.block === 'sound');
      if (snd) (snd.content || []).forEach(n => { if (n.p) { const qs = (n.p.match(new RegExp('«[' + FA + '\\s]+»', 'g')) || []).filter(q => { const t = q.slice(1, -1); const at = n.p.indexOf(q); return !/\s/.test(t) && t.replace(/ـ/g, '').length >= 3 && !/^(.)\1+$/.test(t) && n.p.slice(Math.max(0, at - 30), at).includes('*'); });   /* تک‌حرف، صدای کشیده و عبارت چندکلمه‌ای تقریب نیستند */ if (qs.length && !/شبیه/.test(n.p)) R.add('G.SND.02', 'info', w, 'تقریب با خط فارسی بدون «شبیه»', qs.join(' ')); } });
    });
    if (files.G00) files.G00.appendices.filter(a => a.derived).forEach(a => {
      const found = G.some(f => (f.units || []).some(u => u.id === a.id && !u.derived));
      if (found) R.add('G.UNT.02', 'warn', { file: 'G04', unit: a.id, rec: a.id }, 'ضمیمه باید از داده ساخته شود، نه دستی');
    });

    /* ── قاعده‌های سری P ── */
    K.pconv(files, R);
    K.pkey(files, R);
    K.plessons(files, R);
    K.pvocab(files, R);

    /* ── C.FIL.01 حجم قطعه‌ها ── */
    K.sizes(files, R);

    /* ── دامنهٔ ساختار (G.SCP.*) ── */
    K.scope(files, G, R);

    /* ── روی Markdown ساخته‌شده ── */
    if (render) handbooks.concat(fileList.filter(f => f.kind !== 'handbook')).forEach(f => {
      const entry = { id: f.id, kind: f.kind };
      const md = render(files, entry).md || '';
      const hs = md.split('\n').filter(l => /^#{1,6} /.test(l)).map(l => ({ lvl: l.indexOf(' '), t: l }));
      const h1 = hs.filter(h => h.lvl === 1).length;
      if (h1 !== 1) R.add('C.HDG.01', 'error', { file: f.id }, h1 + ' عنوان H1');
      hs.forEach((h, k) => {
        if (h.lvl > 4) R.add('C.HDG.02', 'error', { file: f.id }, 'سطح ' + h.lvl, h.t);
        if (k && h.lvl > hs[k - 1].lvl + 1) R.add('C.HDG.02', 'warn', { file: f.id }, 'پرش سطح ' + hs[k - 1].lvl + ' به ' + h.lvl, h.t);
      });
      const fences = (md.match(/^```/gm) || []).length;
      if (fences % 2) R.add('C.MRK.03', 'error', { file: f.id }, 'بلوک کد بسته نشده');
      K.emphasis(md).forEach(x => R.add('C.MRK.04', 'error', { file: f.id, unit: 'سطر ' + x.line }, x.count + ' ستارهٔ بی‌جفت در GFM', x.text));
      if (f.kind === 'handbook') K.coverOf(md).forEach(x => R.add(x.rule, 'error', { file: f.id }, x.msg, x.text));
    });
    R.byConstruction = ['C.HDG.04', 'C.PIT.02', 'G.NAM.01', 'G.NAM.02', 'G.PIT.01', 'C.ORD.01', 'C.KEY.01'];
    return R;
  };

  /* ═════════════ دامنهٔ ساختار — نشت ساختار جلوتر ═════════════
   * هر ساختار رجیستری G00 به درس معرفی‌اش وصل است. رشته‌های انگلیسی هر واحد با جایگاه آن واحد
   * در مارپیچ سنجیده می‌شوند. تمرین و مرور ← G.SCP.01 (هشدار)؛ توضیح ← G.SCP.02 (اطلاع)؛
   * پرامپت‌های تولیدی ← G.SCP.03؛ سلامت خود رجیستری ← G.SCP.04.
   */
  K.scope = function (files, G, R) {
    const G0 = files.G00, C = files.C00;
    if (!G0 || !G0.structures) return;
    const cfg = G0.scope || {};
    const lessonN = {}, hbRange = {};
    G.forEach(f => (f.units || []).forEach(u => { if (u.type === 'lesson') { lessonN[u.id] = u.n; const r = hbRange[f.id] = hbRange[f.id] || [u.n, u.n]; r[0] = Math.min(r[0], u.n); r[1] = Math.max(r[1], u.n); } }));
    const topics = new Set((G0.topics || []).map(t => t.id));
    const nsST = new RegExp((C.namespaces.find(n => n.id === 'C.NS.14') || { pattern: '^ST\\.' }).pattern);
    const nsCH = new RegExp((C.namespaces.find(n => n.id === 'C.NS.15') || { pattern: '^CH\\.' }).pattern);
    const W = id => ({ file: 'G00', unit: 'scope', rec: id });
    const compile = (id, list) => (list || []).map(src => { try { return new RegExp(src, 'gi'); } catch (e) { R.add('G.SCP.04', 'error', W(id), 'الگوی نامعتبر', src); return null; } }).filter(Boolean);

    /* G.SCP.04 — رجیستری */
    const seen = new Set();
    const ST = G0.structures.map(s => {
      if (seen.has(s.id)) R.add('C.ID.02', 'error', W(s.id), 'Id تکراری: ' + s.id); seen.add(s.id);
      if (!nsST.test(s.id)) R.add('G.SCP.04', 'error', W(s.id), 'الگوی Id ساختار');
      if (lessonN[s.lesson] == null) R.add('G.SCP.04', 'error', W(s.id), 'درس ناموجود: ' + s.lesson);
      if (!topics.has(s.topic)) R.add('G.SCP.04', 'error', W(s.id), 'مبحث ناموجود: ' + s.topic);
      if (!(s.detect || []).length) R.add('G.SCP.04', 'error', W(s.id), 'ساختار بدون الگو');
      return { s, n: lessonN[s.lesson] || 0, re: compile(s.id, s.detect) };
    });
    const CH = (G0.chunks || []).map(c => {
      if (seen.has(c.id)) R.add('C.ID.02', 'error', W(c.id), 'Id تکراری: ' + c.id); seen.add(c.id);
      if (!nsCH.test(c.id)) R.add('G.SCP.04', 'error', W(c.id), 'الگوی Id تکه');
      if (lessonN[c.since] == null) R.add('G.SCP.04', 'error', W(c.id), 'درس ناموجود: ' + c.since);
      (c.covers || []).forEach(x => { if (!G0.structures.some(s => s.id === x)) R.add('G.SCP.04', 'error', W(c.id), 'ساختار ناموجود: ' + x); });
      return { c, n: lessonN[c.since] || 0, re: compile(c.id, c.match) };
    });
    const maxN = Math.max(0, ...ST.map(x => x.n));

    /* استخراج انگلیسی: رشتهٔ بی‌حرف فارسی کامل، وگرنه فقط ایتالیک‌ها */
    const clean = t => t.replace(/\[\[[^\]]+\]\]/g, ' ').replace(/`[^`]*`/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
    const english = s => {
      if (!isFa(s)) return [clean(s.replace(/\*/g, ''))].filter(Boolean);
      return italics(s.replace(/\[\[[^\]]+\]\]/g, ' ')).map(clean).filter(x => x && !isFa(x));
    };
    /* ارجاعی که پیش‌نگری را آگاهانه می‌کند */
    const pointsTo = (s, n) => {
      let ok = false;
      s.replace(/\[\[([a-z]+):([^\]]+)\]\]/g, (_, t, id) => {
        if (t === 'lesson' && (lessonN[id] || 0) >= n) ok = true;
        if (t === 'lessons') id.split(/[,-]/).forEach(x => { if ((lessonN[x] || 0) >= n) ok = true; });
        if ((t === 'file' || t === 'hb') && hbRange[id] && hbRange[id][1] >= n) ok = true;
        if (t === 'hb' && lessonN[id] != null && lessonN[id] >= n) ok = true;
        return '';
      });
      return ok;
    };
    const detect = (seg, pos) => {
      let t = seg;
      CH.forEach(x => { if (pos >= x.n) x.re.forEach(re => { t = t.replace(re, ' '); }); });
      const early = new Set();             // تکه‌ای که هنوز مجاز نیست: فقط ساختار پایه‌اش گزارش شود، نه پوشش‌داده‌هایش
      CH.forEach(x => { if (pos < x.n && x.re.some(re => { re.lastIndex = 0; return re.test(t); })) (x.c.covers || []).forEach(id => early.add(id)); });
      const hits = [];
      ST.forEach(x => { if (x.n > pos && !early.has(x.s.id) && x.re.some(re => { re.lastIndex = 0; return re.test(t); })) hits.push(x); });
      return hits;
    };
    const skip = new Set(cfg.skipKeys || []), practice = new Set(cfg.practiceKeys || []);
    const exempt = new Set(cfg.exemptUnits || []);
    const order = G.map(f => f.id).sort();
    const from = cfg.fromHandbook || 'G02';

    G.filter(f => f.id >= from).forEach(f => {
      const r = hbRange[f.id]; if (!r) return;
      (f.units || []).forEach((u, ui) => {
        const suffix = String(u.id || '').split('.').pop();
        if (u.type === 'appendix' || exempt.has(suffix)) return;
        const before = !(f.units.slice(0, ui).some(x => x.type === 'lesson'));
        const pos = u.type === 'lesson' ? u.n : (before ? r[0] - 1 : r[1]);
        if (pos >= maxN) return;
        const isReview = u.type === 'review';
        (function walk(o, key, rec, inPractice, row) {
          if (typeof o === 'string') {
            const sev = (isReview || inPractice || practice.has(key)) ? 'warn' : 'info';
            const rule = sev === 'warn' ? 'G.SCP.01' : 'G.SCP.02';
            english(o).forEach(seg => {
              const hits = detect(seg, pos);
              if (!hits.length) return;
              if (sev === 'info' && hits.every(h => pointsTo(row || o, h.n))) return;
              hits.forEach(h => R.add(rule, sev, { file: f.id, unit: u.id, rec: rec || u.id },
                h.s.id + ' (درس ' + h.n + ') در ' + (u.type === 'lesson' ? 'درس ' + u.n : u.id), seg.length > 140 ? seg.slice(0, 137) + '…' : seg));
            });
            return;
          }
          if (Array.isArray(o)) { const r = o.length && o.every(x => typeof x === 'string') ? o.join(' | ') : row; o.forEach(x => walk(x, key, rec, inPractice, r)); return; }   // سطر جدول: ارجاع در هر خانه کافی است
          if (!o || typeof o !== 'object') return;
          const r2 = (typeof o.id === 'string') ? o.id : rec;
          const p2 = inPractice || !!o.band || (o.items && o.type && /^B\./.test(o.type));
          for (const [k, v] of Object.entries(o)) {
            if (skip.has(k) || SKIP_KEYS.has(k)) continue;
            walk(v, k, r2, p2 && k !== 'why' && k !== 'sampleWhy' && k !== 'keyWhyRaw' && k !== 'title');
          }
        })(u, '', u.id, false);
      });
    });

    /* G.SCP.03 — دامنهٔ پرامپت‌های تولیدی */
    const pats = new Set(cfg.promptPatterns || []), terms = (cfg.promptTerms || []).map(t => t.toLowerCase());
    G.forEach(f => (f.units || []).forEach(u => {
      if (u.type !== 'lesson' || u.n >= maxN) return;
      walkObj(u, o => {
        const p = o.prompt; if (!p || p.ref || !pats.has(p.pattern)) return;
        if ((p.allow || []).includes('G.SCP.03')) { R.waived++; return; }
        const named = p.en.some(l => /\bonly\b/i.test(l) && terms.some(t => l.toLowerCase().includes(t)));
        if (!named) R.add('G.SCP.03', 'warn', { file: f.id, unit: u.id, rec: p.pattern + '@' + u.id }, 'پرامپت تولیدی بدون سطر «only» با نام ساختار', (p.en.find(l => /\bonly\b/i.test(l)) || p.en[0]));
      }, {});
    }));
  };

  /* حجم تخمینی هر قطعهٔ داده: پوشش ثابت + JSON با تورفتگی یک‌فاصله، همان قالب فایل روی دیسک */
  K.sizes = function (files, R) {
    const env = (files.C00S && files.C00S.envelope) || {}, max = env.maxBytes || 256000, ratio = env.warnRatio || 0.9;
    const E = root.EFL || {}, parts = E.parts || [], reg = E.registry;
    const enc = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
    const bytes = t => enc ? enc.encode(t).length : unescape(encodeURIComponent(t)).length;
    K.sizeTable = [];
    parts.forEach(p => {
      const hb = reg && root.EFLRender ? root.EFLRender.hbEntry(p.file) : null;
      const path = hb && hb.paths ? hb.paths[(p.part || 1) - 1] : p.file + ' · ' + p.part;
      const raw = (k, v) => { if (v && v.type === 'lesson' && v.id) { const c = Object.assign({}, v); delete c.n; delete c.title; return c; } return v; };   // assemble عنوان و شمارهٔ کاتالوگ را روی درس‌ها گذاشته است
      const n = bytes(JSON.stringify(p, raw, 1)) + bytes(path) + (p.of > 1 ? 190 : 170);
      K.sizeTable.push({ file: p.file, path, bytes: n, max });
      const w = { file: p.file, unit: '', rec: path };
      if (n > max) R.add('C.FIL.01', 'error', w, 'بالای سقف: ' + Math.round(n / 1024) + ' از ' + Math.round(max / 1024) + ' KB');
      else if (n > max * ratio) R.add('C.FIL.01', 'info', w, 'نزدیک سقف: ' + Math.round(n / 1024) + ' از ' + Math.round(max / 1024) + ' KB (' + Math.round(100 * n / max) + '%)');
    });
  };

  /* ═════════════ C.MRK.04 — تأکید سازگار با GFM ═════════════
   * الگوریتم delimiter-run در CommonMark (همان که GFM و Kelk و markdown-it به کار می‌برند)
   * برای «*» شبیه‌سازی می‌شود. هر ستاره‌ای که پس از جفت‌شدن باقی بماند، در خروجی به‌صورت
   * نویسهٔ «*» دیده می‌شود. مشکل رایج: ** چسبیده به حرف از یک سو و به نشانه از سوی دیگر،
   * مثل Ali**'s** — چنین ** نمی‌تواند باز کند. چاره: کل کلمه را پررنگ کن: **Ali's**.
   * ستارهٔ عمدی با \* گریز داده می‌شود. کد درون‌خطی و بلوک کد سنجیده نمی‌شوند.
   */
  K.emphasis = function (md) {
    const P = /[\p{P}\p{S}]/u, WS = /\s/u, out = [];
    const isWS = c => c === undefined || WS.test(c), isP = c => c !== undefined && P.test(c);
    const check = text => {
      const t = text.replace(/\\[\\`*_]/g, 'xx').replace(/(`+)[^`]*?\1/g, m => 'x'.repeat(m.length));
      const D = [];
      t.replace(/\*+/g, (run, i) => {
        const b = t[i - 1], a = t[i + run.length];
        const left = !isWS(a) && (!isP(a) || isWS(b) || isP(b));
        const right = !isWS(b) && (!isP(b) || isWS(a) || isP(a));
        D.push({ len: run.length, orig: run.length, open: left, close: right });
        return run;
      });
      for (let c = 0; c < D.length; c++) {
        const C = D[c]; if (!C.close) continue;
        while (C.len > 0) {
          let o = c - 1;
          for (; o >= 0; o--) {
            const O = D[o]; if (!O.open || O.len === 0) continue;
            if ((O.close || C.open) && (O.orig + C.orig) % 3 === 0 && !(O.orig % 3 === 0 && C.orig % 3 === 0)) continue;
            break;
          }
          if (o < 0) break;
          const O = D[o], use = (O.len >= 2 && C.len >= 2) ? 2 : 1;
          O.len -= use; C.len -= use;
          for (let k = o + 1; k < c; k++) if (D[k].len) { D[k].stray = true; }
        }
      }
      return D.reduce((n, d) => n + d.len, 0);
    };
    let inFence = false, para = [], start = 0;
    const flush = () => {
      if (!para.length) return;
      para.forEach(p => { const n = check(p.t); if (n) out.push({ line: p.n, count: n, text: p.t.length > 140 ? p.t.slice(0, 137) + '…' : p.t }); });
      para = [];
    };
    md.split('\n').forEach((line, i) => {
      if (/^```/.test(line)) { inFence = !inFence; flush(); return; }
      if (inFence) return;
      if (/^\s*\|/.test(line)) {                  // سطر جدول: هر خانه جدا
        if (/^\s*\|[\s:|-]+\|\s*$/.test(line)) return;
        line.replace(/\\\|/g, 'x').split('|').slice(1, -1).forEach(cell => para.push({ n: i + 1, t: cell.trim() }));
        flush(); return;
      }
      const body = line.replace(/^\s*(>\s?)*(#{1,6}\s|[-*+]\s|\d+[.)]\s)?/, '');
      if (!body.trim()) { flush(); return; }
      para.push({ n: i + 1, t: body }); flush();
    });
    flush();
    return out;
  };

  /* ═════════════ قاعده‌های سری تلفظ (P.*) — ثبت‌های P00 در برابر کاتالوگ ═════════════ */
  K.pconv = function (files, R) {
    const D = files.P00, C = files.C00; if (!D) return;
    const S = (root.EFL && root.EFL.registry && root.EFL.registry.catalog || []).find(x => x.series === 'P');
    const G = (root.EFL && root.EFL.registry && root.EFL.registry.catalog || []).find(x => x.series === 'G');
    if (!S) return;
    const W = rec => ({ file: 'P00', unit: 'catalog', rec });
    const nsL = new RegExp((C.namespaces.find(n => n.id === 'C.NS.04') || {}).pattern || '^P\\.L\\d{2}$');
    const nsP = new RegExp((C.namespaces.find(n => n.id === 'C.NS.06') || {}).pattern || '^P-\\d{2}$');
    const nsK = new RegExp((C.namespaces.find(n => n.id === 'C.NS.08') || {}).pattern || '^[A-Z]{3}$');
    const L = {}; let expect = 1;
    (S.handbooks || []).forEach((h, k) => {
      const g = G && (G.handbooks || [])[k];
      if (!h.pair || !g || g.id !== h.pair || g.n !== h.n) R.add('P.PAR.01', 'error', W(h.id), 'همتای گرامر نادرست: ' + h.pair);
      (h.lessons || []).forEach(l => {
        if (l.n !== expect) R.add('P.CAT.01', 'error', W(l.id), 'شمارهٔ ' + l.n + ' به‌جای ' + expect);
        if (!nsL.test(l.id) || l.id !== 'P.L' + String(l.n).padStart(2, '0')) R.add('P.CAT.01', 'error', W(l.id), 'Id با شماره نمی‌خواند');
        if ((l.pitfalls || []).length > 2) R.add('P.PIT.03', 'error', W(l.id), (l.pitfalls || []).length + ' دام');
        L[l.id] = l; expect++;
      });
    });
    const P = {};
    D.pitfalls.forEach(x => {
      P[x.id] = x;
      if (!nsP.test(x.id)) R.add('P.PIT.01', 'error', W(x.id), 'الگوی Id دام');
      ['type', 'wrong', 'right', 'production', 'recognition'].forEach(k => { if (!x[k]) R.add('P.PIT.01', 'error', W(x.id), 'فیلد خالی: ' + k); });
      if (!D.diffTypes[x.type]) R.add('P.PIT.01', 'error', W(x.id), 'نوع تفاوت ناشناخته: ' + x.type);
      if (!(x.lessons || []).length) R.add('P.PIT.02', 'error', W(x.id), 'دام بی‌درس');
      (x.lessons || []).forEach(lid => { if (!L[lid]) R.add('P.PIT.02', 'error', W(x.id), 'درس ناموجود: ' + lid); else if (!(L[lid].pitfalls || []).includes(x.id)) R.add('P.PIT.02', 'error', W(x.id), lid + ' این دام را در کاتالوگ ندارد'); });
    });
    const K2 = {};
    D.codes.forEach(c => {
      K2[c.id] = c;
      if (!nsK.test(c.id)) R.add('P.COD.01', 'error', W(c.id), 'الگوی کد');
      if (!(c.lessons || []).length) R.add('P.COD.01', 'error', W(c.id), 'کد بی‌درس');
      (c.lessons || []).forEach(lid => { if (!L[lid]) R.add('P.COD.01', 'error', W(c.id), 'درس ناموجود: ' + lid); else if (!(L[lid].codes || []).includes(c.id)) R.add('P.COD.01', 'error', W(c.id), lid + ' این کد را در کاتالوگ ندارد'); });
    });
    /* P.MAP.01 — نگاشت 🔊 گرامر به درس تلفظ */
    const withSound = []; Object.values(files).filter(f => f && f.kind === 'handbook' && f.series === 'G').forEach(f => (f.units || []).forEach(u => { if (u.type === 'lesson' && (u.blocks || []).some(b => b.block === 'sound')) withSound.push(u.id); }));
    const seenG = new Set();
    (D.soundMap || []).forEach(m => {
      if (seenG.has(m.g)) R.add('P.MAP.01', 'error', W(m.g), 'ردیف تکراری');
      seenG.add(m.g);
      if (!withSound.includes(m.g)) R.add('P.MAP.01', 'error', W(m.g), 'درس گرامر بلوک 🔊 ندارد یا ناموجود است');
      (m.p || []).forEach(l => { if (!L[l]) R.add('P.MAP.01', 'error', W(m.g), 'درس تلفظ ناموجود: ' + l); });
    });
    if (D.soundMap) withSound.forEach(g => { if (!seenG.has(g)) R.add('P.MAP.01', 'error', W(g), 'بلوک 🔊 بی‌نگاشت'); });
    Object.values(L).forEach(l => {
      (l.pitfalls || []).forEach(p => { if (!P[p]) R.add('P.PIT.02', 'error', W(l.id), 'دام ثبت‌نشده: ' + p); else if (!P[p].lessons.includes(l.id)) R.add('P.PIT.02', 'error', W(l.id), p + ' این درس را ندارد'); });
      (l.codes || []).forEach(c => { if (!K2[c]) R.add('P.COD.01', 'error', W(l.id), 'کد ثبت‌نشده: ' + c); else if (!K2[c].lessons.includes(l.id)) R.add('P.COD.01', 'error', W(l.id), c + ' این درس را ندارد'); });
    });
  };

  /* ═════════════ P.KEY.* و P.PRN.01 — بازنویسی‌های درون داده ═════════════
   * [[rs:…]] با کلید سنجیده می‌شود؛ [[pron:…]] باید پارس شود و خروجی‌اش هم همان سنجش را بگذراند؛ [[rsx:…]] عمداً نه.
   */
  K.respellProblems = function (files, raw) {
    const P = files.P00, out = [];
    const VOW = (P.vowels || []).map(v => v.key).concat(['i', 'e']);
    const CON = Array.from(new Set(Object.values(P.consonants || {})));
    const TOK = VOW.concat(CON).sort((a, b) => b.length - a.length);
    const SYLL = /^(?:[bdtkpgfvszm]|ch|sh|th|dh)?(?:l|n|m)(?:t|d|s|z|ts|dz)?$/;   // همخوان هجایی، و پایانه‌ای پس از آن: tn، dnt، tnz
    const tok = sy => { const o = []; let i = 0; while (i < sy.length) { const t = TOK.find(x => sy.startsWith(x, i)); if (!t) return { bad: sy[i] }; o.push(t); i += t.length; } return { toks: o }; };
    const plain = raw.replace(/[()]/g, '');
    if (/[cqx'^]/i.test(plain.replace(/ch|sh/gi, ''))) out.push(['P.KEY.01', 'error', 'حرف یا نشانهٔ بیرون از کلید']);
    const syls = plain.split('-').filter(Boolean);
    const prim = syls.map((x, k) => /^[A-Z]+$/.test(x) ? k : -1).filter(k => k >= 0);
    const sec = syls.map((x, k) => /^[A-Z][a-z]+$/.test(x) ? k : -1).filter(k => k >= 0);
    if (syls.length > 1 && prim.length !== 1) out.push(['P.KEY.02', 'error', 'تکیهٔ اصلی باید دقیقاً یکی باشد (' + prim.length + ')']);
    if (prim.length && sec.some(k => k > prim[0])) out.push(['P.KEY.02', 'error', 'علامت تکیهٔ ثانویه بعد از تکیهٔ اصلی']);
    syls.forEach((sy, k) => {
      const low = sy.toLowerCase(); if (SYLL.test(low)) return;
      const r = tok(low); if (r.bad) { out.push(['P.KEY.03', 'error', '«' + sy + '»: نشانهٔ ناشناخته «' + r.bad + '»']); return; }
      const nuc = r.toks.filter(t => VOW.includes(t));
      if (nuc.length !== 1) { out.push(['P.KEY.03', 'error', '«' + sy + '»: ' + nuc.length + ' هستهٔ واکه — مرز هجا جا افتاده']); return; }
      const v = nuc[0], pos = r.toks.indexOf(v), closed = pos < r.toks.length - 1;
      if ((v === 'i' || v === 'e') && !closed) out.push(['P.KEY.04', 'error', '«' + sy + '»: `' + v + '` در هجای باز؛ باید `' + v + 'h`']);
      if ((v === 'ih' || v === 'eh') && closed && r.toks[pos + 1] !== 'r') out.push(['P.KEY.04', 'error', '«' + sy + '»: `' + v + '` در هجای بسته؛ باید `' + v[0] + '`']);
      if (v === 'air' && k + 1 < syls.length) { const n = tok(syls[k + 1].toLowerCase()); if (n.toks && VOW.includes(n.toks[0])) out.push(['P.KEY.04', 'error', '«' + sy + '»: `air` پیش از واکه؛ باید `eh` و `r` در آغاز هجای بعد']); }
      const ng = r.toks.indexOf('ng'); if (ng >= 0 && /^(k|g)$/.test(r.toks[ng + 1] || '')) out.push(['P.KEY.04', 'error', '«' + sy + '»: `ng` پیش از k یا g؛ باید `n`']);
      if (r.toks[r.toks.length - 1] === 'ng' && k + 1 < syls.length && /^[kg]/.test(syls[k + 1].toLowerCase())) out.push(['P.KEY.04', 'error', '«' + sy + '»: `ng` پیش از k یا g در هجای بعد؛ باید `n`']);
      if (v === 'u' && !prim.includes(k) && !sec.includes(k)) out.push(['P.KEY.04', 'info', '«' + sy + '»: `u` (صدای *book*) در هجای بی‌تکیه — درست فقط اگر واقعاً همین صداست']);
    });
    return out;
  };
  /* ═════════════ P.LSN.01، P.PRC.01 — اسکلت و بندهای درس تلفظ (D-027) ═════════════ */
  const pCatalog = () => ((root.EFL && root.EFL.registry && root.EFL.registry.catalog) || []).find(x => x.series === 'P') || { handbooks: [] };
  K.plessons = function (files, R) {
    const D = files.P00, C = files.C00; if (!D || !D.skeleton) return;
    const skel = D.skeleton.map(s => s.block);
    const okBlock = new Set(C.blocks.filter(b => (b.series || []).includes('P')).map(b => b.id));
    const rank = b => (C.bandTypes.find(t => t.id === b.type) || { rank: 9 }).rank;
    Object.values(files).filter(f => f && f.kind === 'handbook' && f.series === 'P').forEach(f => {
      const h = (pCatalog().handbooks || []).find(x => x.id === f.id); if (!h) return;
      const want = (h.lessons || []).map(l => l.id), got = (f.units || []).filter(u => u.type === 'lesson').map(u => u.id);
      if (want.join() !== got.join()) R.add('P.LSN.01', 'error', { file: f.id }, 'درس‌های جزوه با کاتالوگ نمی‌خوانند: ' + got.join('، '));
      (f.units || []).filter(u => u.type === 'lesson').forEach(u => {
        const w = { file: f.id, unit: u.id, rec: u.id }, cat = (h.lessons || []).find(l => l.id === u.id) || {};
        let last = -1;
        u.blocks.forEach(b => {
          if (!okBlock.has(b.block)) R.add('P.LSN.01', 'error', w, 'بلوک بیرون از سری تلفظ: ' + b.block);
          const k = skel.indexOf(b.block); if (k < last) R.add('P.LSN.01', 'error', w, 'ترتیب بلوک خلاف اسکلت: ' + b.block); last = Math.max(last, k);
        });
        D.skeleton.filter(s => s.status === 'required').forEach(s => { if (!u.blocks.some(b => b.block === s.block)) R.add('P.LSN.01', 'error', w, 'بلوک اجباری غایب: ' + s.block); });
        const sc = u.blocks.find(b => b.block === 'selfcheck'), ol = sc && (sc.content || []).find(n => n.ol);
        if (!ol || ol.ol.length !== 5) R.add('P.LSN.01', 'error', w, 'خودسنجی ' + (ol ? ol.ol.length : 0) + ' قلمی');
        const wb = u.blocks.find(b => b.block === 'wordbank'), nw = wb ? (wb.content || []).reduce((n, x) => n + ((x.words || []).length), 0) : 0;
        if (nw > 8) R.add('P.LSN.01', 'warn', w, nw + ' واژه؛ حداکثر هشت');
        const pits = []; walkObj(u, o => { if (o.pitfalls) o.pitfalls.forEach(p => pits.push(p.id)); });
        const cp = cat.pitfalls || [];
        cp.forEach(p => { if (!pits.includes(p)) R.add('P.PIT.02', 'error', w, 'دام کاتالوگ در بلوک ⚠️ نیامده: ' + p); });
        pits.forEach(p => { if (!cp.includes(p)) R.add('P.PIT.02', 'error', w, 'دام بیرون از کاتالوگ این درس: ' + p); });
        const bandsIn = blk => { const out = []; u.blocks.filter(b => b.block === blk).forEach(b => walkObj(b, o => { if (o.band) out.push(o.band); })); return out; };
        const pr = bandsIn('practice'), mo = bandsIn('mouth'), all = pr.concat(mo);
        ['B.recognize', 'B.controlled', 'B.respell', 'B.free'].forEach(t => { const n = pr.filter(b => b.type === t).length; if (n !== 1) R.add('P.PRC.01', 'warn', w, n + ' بند ' + t); });
        if (mo.filter(b => b.type === 'B.mouth').length !== 1 || mo.some(b => b.type !== 'B.mouth')) R.add('P.PRC.01', 'error', w, 'بلوک 👄 باید دقیقاً یک بند B.mouth داشته باشد');
        if (pr.some(b => b.type === 'B.mouth')) R.add('P.PRC.01', 'error', w, 'بند B.mouth فقط در بلوک 👄');
        all.forEach((b, k) => { if (k && rank(b) < rank(all[k - 1])) R.add('P.PRC.01', 'error', { file: f.id, unit: u.id, rec: b.id }, 'ترتیب نوع بند خلاف رتبه'); });
        mo.forEach(b => (b.items || []).forEach(it => { if (it.a) R.add('P.PRC.01', 'error', { file: f.id, unit: u.id, rec: it.id }, 'قلم تمرین دهان پاسخ دارد'); }));
      });
    });
  };
  /* ═════════════ P.VOC.01 — واژگان جفت‌شده (D-027) ═════════════
   * واژگان مجاز: هر کلمهٔ انگلیسی جزوه‌های گرامر تا همتای همین جزوه، به‌علاوهٔ فهرست پایهٔ P00.
   * کلمه‌های مثال: [[pron:word|…]] و متن ایتالیک درس‌ها و مرورها؛ پرامپت‌ها جدا سنجیده نمی‌شوند. */
  const enTokens = s => noCode(s).replace(/\[\[[^\]]*\]\]/g, ' ').toLowerCase().split(/[^a-z']+/).map(x => x.replace(/^'+|'+$/g, '')).filter(Boolean);
  K.pvocab = function (files, R) {
    const D = files.P00; if (!D) return;
    const base = new Set(); (D.vocA1 || []).concat((D.vowels || []).map(v => ({ en: v.anchor })), (D.diagnostic || []).map(d => ({ en: d.words.join(' ') }))).forEach(v => enTokens(v.en).forEach(x => base.add(x)));   // فهرست پایه، لنگرهای کلید و کلمه‌های آزمون تشخیصی
    const gOf = n => Object.values(files).filter(f => f && f.kind === 'handbook' && f.series === 'G' && f.n <= n);
    const VOC_SKIP = new Set(['id', 'lucide', 'type', 'block', 'pattern', 'theme', 'pos', 'source', 'contrast', 'pit', 'ref', 'lvl']);
    const known = new Map();
    const knownFor = n => {
      if (known.has(n)) return known.get(n);
      const W = new Set(base);
      gOf(n).forEach(f => (function w(o) { if (typeof o === 'string') { enTokens(o).forEach(x => W.add(x)); return; } if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(w); if (o.prompt) return; Object.entries(o).forEach(([k, v]) => { if (!VOC_SKIP.has(k)) w(v); }); })(f.units));
      known.set(n, W); return W;
    };
    const ok = (W, x) => [x, x.replace(/'s$/, ''), x.replace(/s$/, ''), x.replace(/es$/, ''), x.replace(/ies$/, 'y'), x.replace(/ed$/, ''), x.replace(/d$/, ''), x.replace(/ied$/, 'y'), x.replace(/ing$/, ''), x.replace(/ing$/, 'e'), x + 's', x + 'es', x + "'s", x.replace(/n't$/, '')].some(y => y && W.has(y));
    Object.values(files).filter(f => f && f.kind === 'handbook' && f.series === 'P').forEach(f => {
      const h = (pCatalog().handbooks || []).find(x => x.id === f.id); if (!h || !(h.lessons || []).length) return;
      const W = knownFor(h.n), cmp = new Set((f.compareOnly || []).map(x => x.toLowerCase())), loan = new Set((f.loanwords || []).map(x => x.toLowerCase()));
      (f.units || []).filter(u => u.type === 'lesson' || u.type === 'review').forEach(u => {
        const seen = new Map();          // کلمه ← آیا در رشته‌ای با برچسب آمده
        (function w(o) {
          if (typeof o === 'string') {
            const s = noCode(o), lab = s.includes('فقط برای مقایسه');
            const toks = [];
            s.replace(/\[\[pron:([^|\]]+)\|/g, (_, x) => { toks.push(x.toLowerCase()); return ''; });
            (s.replace(/\[\[[^\]]*\]\]/g, ' ').replace(/\*\*/g, '').match(/\*[^*]+\*/g) || []).filter(m => !/^\*-/.test(m)).forEach(m => enTokens(m).forEach(x => { if (x.length > 3) toks.push(x); }));   // پسوند (*-tion*) کلمه نیست   // تکه‌های املایی کوتاه (*ea*، *th*) کلمه نیستند
            toks.forEach(x => seen.set(x, (seen.get(x) || false) || lab));
            return;
          }
          if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(w); if (o.prompt) return;
          Object.entries(o).forEach(([k, v]) => { if (!VOC_SKIP.has(k)) w(v); });
        })(u.blocks || u.content);
        seen.forEach((lab, x) => {
          const where = { file: f.id, unit: u.id, rec: u.id };
          if (loan.has(x)) return;
          if (cmp.has(x)) { if (!lab) R.add('P.VOC.01', 'warn', where, 'عضو مقایسه‌ای بدون برچسب «فقط برای مقایسه» در این درس', x); return; }
          if (!ok(W, x)) R.add('P.VOC.01', 'warn', where, 'بیرون از واژگان جزوه‌های گرامر 1 تا ' + h.n + ' و فهرست پایهٔ P00', x);
        });
      });
    });
  };
  K.pkey = function (files, R) {
    if (!files.P00) return;
    (files.P00.pronTests || []).forEach(t => {
      let got; try { got = root.EFLRender.respell(files, t.arpa).replace(/\*\*/g, ''); } catch (e) { got = 'خطا: ' + e.message; }
      if (got !== t.expect) R.add('P.PRN.02', 'error', { file: 'P00', unit: 'pronTests', rec: t.arpa }, 'انتظار ' + t.expect + '، ساخته شد ' + got);
      if (t.word && (t.allow || []).includes('P.CMU.01')) R.waived++;
      else if (t.word) K.cmuCompare(files, t.word, t.arpa, { file: 'P00', unit: 'pronTests', rec: t.word }, R);
    });
    Object.values(files).filter(f => f && (f.series === 'P' || f.id === 'P00' || f.kind === 'handbook')).forEach(f => {
      strings(f, (sv, c) => {
        noCode(String(sv)).replace(/\[\[(rs|pron):([^\]]+)\]\]/g, (_, t, id) => {
          const w = { file: f.id, unit: c.unit, rec: c.rec };
          const bar = id.indexOf('|'), word = bar > 0 ? id.slice(0, bar) : null, arpa = bar > 0 ? id.slice(bar + 1) : id;
          let text = id;
          if (t === 'pron') {
            if (word) K.cmuCompare(files, word, arpa, w, R);
            try { text = root.EFLRender.respell(files, arpa).replace(/\*\*/g, ''); }
            catch (e) { R.add('P.PRN.01', 'error', w, e.message, id); return ''; }
          }
          K.respellProblems(files, text).forEach(([rule, sev, msg]) => R.add(rule, sev, w, msg, (t === 'pron' ? arpa + ' → ' : '') + text));
          return '';
        });
      });
    });
  };

  /* ═════════════ P.CMU.01 — مقایسه با CMUdict (D-025) ═════════════ */
  K.cmuNorm = arpa => {
    const out = [];
    arpa.replace(/\./g, ' ').trim().split(/\s+/).forEach(p => {
      let b = p.replace(/[012]$/, ''), d = (/[012]$/.exec(p) || [''])[0];
      if (b === 'AO') b = 'AA';                                   // ادغام cot و caught
      if (b === 'DX' || b === 'Q') b = 'T*';                      // روان و چاکنایی ← T یا D
      if (b === 'EN' || b === 'EL' || b === 'EM') { out.push(['AH', d || '0']); out.push([b[1], '']); return; }
      if (b === 'ER') { out.push(['AH', d || '0']); out.push(['R', '']); return; }
      if (/^[A-Z]+$/.test(b) && /^(IY|IH|EH|AE|AA|UW|UH|AH|EY|AY|OY|AW|OW)$/.test(b)) out.push([b, d || '0']); else out.push([b, '']);
    });
    return out;
  };
  K.cmuDiff = (ours, cmu) => {
    const a = K.cmuNorm(ours), b = K.cmuNorm(cmu);
    const va = a.filter(x => x[1]), vb = b.filter(x => x[1]);
    if (va.length !== vb.length) return { score: 9, msg: ['شمار هجا ' + va.length + '، CMUdict ' + vb.length] };
    const msg = [], rev = [];
    const pa = va.map((x, k) => x[1] === '1' ? k + 1 : 0).filter(Boolean).join(','), pb = vb.map((x, k) => x[1] === '1' ? k + 1 : 0).filter(Boolean).join(',');
    if (pa !== pb && !(pb.includes(',') && pb.split(',').includes(pa))) msg.push('تکیهٔ اصلی هجای ' + pa + '، CMUdict ' + pb);
    const ca = a.filter(x => !x[1]).map(x => x[0]), cb = b.filter(x => !x[1]).map(x => x[0]);
    const eq = (x, y) => x === y || (x === 'T*' && (y === 'T' || y === 'D')) || (y === 'T*' && (x === 'T' || x === 'D'));
    if (ca.length !== cb.length || ca.some((x, k) => !eq(x, cb[k]))) msg.push('همخوان‌ها ' + ca.join(' ') + ' ≠ ' + cb.join(' '));
    va.forEach((x, k) => { const y = vb[k]; if (x[0] === y[0]) return;
      if (x[1] === '0' && y[1] === '0' && /^(IH|AH)$/.test(x[0]) && /^(IH|AH)$/.test(y[0])) return;   /* دو واکهٔ ضعیف بی‌تکیه، i و uh، هم‌ارزند (D-027، D-028) */
      if ((x[1] !== '1' || y[1] !== '1') && /^(AH|IH)$/.test(x[0] + '|' + y[0]) === false && (/^(AH|IH)$/.test(x[0]) || /^(AH|IH)$/.test(y[0]))) rev.push('هجای ' + (k + 1) + ' ' + x[0] + '/' + y[0]); else msg.push('واکهٔ هجای ' + (k + 1) + ' ' + x[0] + ' ≠ ' + y[0]); });
    return { score: msg.length, msg, rev };
  };
  K.cmuCompare = function (files, word, arpa, where, R) {
    const D = root.EFL && root.EFL.cmu; if (!D) return;
    const v = D[word.toLowerCase()];
    if (!v) { R.add('P.CMU.01', 'info', where, 'در زیرمجموعهٔ CMUdict نیست — زیرمجموعه را از نو بساز', word); return; }
    const best = v.map(c => Object.assign({ c }, K.cmuDiff(arpa, c))).sort((x, y) => x.score - y.score)[0];
    if (best.score) R.add('P.CMU.01', 'warn', where, best.msg.join('؛ ') + ' [CMUdict: ' + best.c + ']', word + ' — ' + arpa);
    else if (best.rev && best.rev.length) R.add('P.CMU.01', 'info', where, 'واکهٔ بی‌تکیه، برای بازبینی: ' + best.rev.join('، ') + ' [CMUdict: ' + best.c + ']', word);
  };

  K.AMBIGUOUS = new Set(['بخش', 'عبارت', 'رابطه', 'متمم', 'شکل ساده', 'زمان فعل', 'زمان دستوری', 'وابسته', 'صفت مفعولی', 'اسم مفعول', 'مصدر بدون to', 'صدای صدادار', 'سطح رسمیت', 'نقش‌نمای اضافه', 'وجه التزامی', 'فاعل ظاهری', 'یای وحدت', 'حرف نشانهٔ مفعول', 'آوانگاری با حروف انگلیسی']);
  let VIDX = null;
  K.vocabIndex = files => { if (VIDX) return VIDX; VIDX = {}; Object.values(files).forEach(f => f && f.kind === 'handbook' && walkObj(f.units, o => { if (o.words) o.words.forEach(w => { if (w.id) VIDX[w.id] = w; }); }, {})); return VIDX; };
  K.refExists = function (files, type, id) {
    const C = files.C00;
    if (type === 'term') return C.glossary.some(t => t.id === id);
    if (type === 'block') return C.blocks.some(b => b.id === id);
    if (type === 'hb') return !!(root.EFLRender && root.EFLRender.hbOfLesson(files, id));
    if (type === 'ai') return C.prompts.patterns.some(p => p.id === id);
    if (type === 'rs' || type === 'rsx') return /^[A-Za-z()-]+$/.test(id);
    if (type === 'pron') { try { root.EFLRender.respell(files, id.split('|').pop()); return true; } catch (e) { return false; } }
    if (type === 'file') return !!files[id] || /^[GP]0[0-5]$/.test(id);
    if (type === 'lessons') { const m = /^(G\.L\d+)-(G\.L\d+)$/.exec(id); const l = m ? [m[1], m[2]] : id.split(','); return l.length > 1 && l.every(x => K.refExists(files, 'lesson', x)); }
    if (type === 'lesson' && root.EFLRender && root.EFLRender.lessonEntry(id)) return true;
    let found = false;
    Object.values(files).forEach(f => f && f.kind === 'handbook' && walkObj(f.units, o => {
      if (type === 'lesson' && o.type === 'lesson' && o.id === id) found = true;
      if (type === 'sec' && o.type === 'section' && o.id === id) found = true;
      if (type === 'band' && o.band && o.band.id === id) found = true;
      if (type === 'pit' && o.pitfalls && o.pitfalls.some(p => p.id === id)) found = true;
    }, {}));
    return found;
  };
  K.ids = function (files) {
    const out = [];
    Object.values(files).forEach(f => f && f.kind === 'handbook' && walkObj(f.units, o => {
      if (UNIT.has(o.type) && o.id) out.push(o.id);
      if (o.band) { out.push(o.band.id); (o.band.items || []).forEach(i => out.push(i.id)); }
      if (o.words) o.words.forEach(w => w.id && out.push(w.id));
      if (o.pitfalls) o.pitfalls.forEach(p => out.push(p.id));
    }, {}));
    return Array.from(new Set(out)).sort();
  };

  /* گزارش Markdown */
  K.report = function (files, R) {
    const rules = {};
    const C = files.C00, G0 = files.G00 || {};
    const all = [].concat(C.voice, C.idRules, C.fileRules || [], C.markup.rules, C.typography, C.headings, C.bandRules, C.pitfallRules, C.register.persian, C.register.english, C.register.neutrality, C.prompts.rules,
      G0.naming || [], G0.blockRules || [], G0.stress || [], G0.verbFormRules || [], G0.unitRules || [], G0.scopeRules || [], (files.P00 && files.P00.rules) || []);
    all.forEach(r => { if (r && r.id) rules[r.id] = r; });
    (C.namespaces || []).forEach(n => rules[n.id] = { title: n.thing });
    const groups = {};
    R.issues.forEach(i => (groups[i.rule] = groups[i.rule] || []).push(i));
    const sevOrder = { error: 0, warn: 1, info: 2 };
    const keys = Object.keys(groups).sort((a, b) => Math.min(...groups[a].map(i => sevOrder[i.sev])) - Math.min(...groups[b].map(i => sevOrder[i.sev])) || a.localeCompare(b));
    const count = s => R.issues.filter(i => i.sev === s).length;
    const lines = ['# گزارش وارسی — Check Report', '',
      'خطا: ' + count('error') + ' · هشدار: ' + count('warn') + ' · اطلاع: ' + count('info'), '',
      '| قاعده | عنوان | شدت | تعداد |', '|---|---|---|---|'];
    const sevFa = { error: 'خطا', warn: 'هشدار', info: 'اطلاع' };
    keys.forEach(k => { const g = groups[k]; const t = rules[k] ? (rules[k].title.fa || '') : ''; lines.push('| `' + k + '` | ' + t + ' | ' + sevFa[g[0].sev] + ' | ' + g.length + ' |'); });
    lines.push('', 'ساخته‌شده از طریق رندر، بنابراین همیشه برقرار: ' + R.byConstruction.map(x => '`' + x + '`').join(' · '));
    keys.forEach(k => {
      const g = groups[k];
      lines.push('', '## `' + k + '` ' + (rules[k] ? rules[k].title.fa : ''), '');
      lines.push('| فایل | واحد | رکورد | پیام | متن |', '|---|---|---|---|---|');
      g.slice(0, 60).forEach(i => lines.push('| ' + [i.file, i.unit, i.rec, i.msg, i.text].map(x => String(x || '').replace(/\|/g, '\\|').replace(/\n/g, ' ').slice(0, 140)).join(' | ') + ' |'));
      if (g.length > 60) lines.push('', '… و ' + (g.length - 60) + ' مورد دیگر.');
    });
    return lines.join('\n') + '\n';
  };

  root.EFLCheck = K;
})(typeof window !== 'undefined' ? window : globalThis);
