/* lib/Html.js — EFLHtml: a handbook as HTML for the web reader, from the same Markdown EFLRender writes (so the web,
   the Markdown and Kelk's PDF/DOCX never say different things). No DOM: runs in the browser and in Node.

   Needs, loaded before it: vendor/marked.umd.min_18.0.14.js (GFM to HTML), lib/Render.js, the data — all of it: a
   handbook's text refers to the other handbooks (section numbers, pitfalls, word lists).

   A handbook is its own page (what comes before the first lesson) and its units: the lessons, the sections of a
   foundations handbook, and the parts after the lessons (reviews, indexes, appendices).

   EFLHtml.list(files, id)      → [{ id: 'G.L01', dom: 'G-L01', type, n, title, label: { fa, en } }]   the units, in order
   EFLHtml.page(files, id, dom) → one unit as a page, or the handbook's own page when dom is the handbook's id:
     { id, dom, type, heading: { fa, en }, headingHtml, lead, parts: [{ id, fa, en, html }], sections: [{ id, level, text }] }
     heading is the page's h1 (null on the handbook's page: the cover data is its heading); lead is the HTML before
     the first part; a part opens with its h2. sections lists every heading with the id its element carries.
   EFLHtml.handbook(files, id)  → { id, title, cover, front: page, units: [page] }                        everything at once

   EFLHtml.path(files)          → { stages: [{ g, p, rows: [{ n, g, p }] }], order: [dom …] }   the paired path (D-042):
     grammar lesson n and pronunciation lesson n are partners; stages follow the grammar handbooks; order is the whole
     walk: the two foundations, then lesson by lesson with each handbook's page before and its review after.

   Ids: a unit carries its record Id with dots as dashes (G.L01 → G-L01, G02.REV → G02-REV); a numbered section
   "1.3 …" → G-L01-3; every other heading, the unit's id plus a running number (-h1, -h2 …).

   Direction: the page is RTL. A run of English (and everything between two English runs: commas, slashes, arrows)
   is one LTR span, so its order and its end punctuation stay right; a block with no Persian in it is LTR as a whole.
   The cover, its page break and the Markdown's header block are left out: the web shows the cover data its own way. */
(function (root) {
  'use strict';
  const H = {};
  const R = () => root.EFLRender, M = () => root.marked;

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = s => String(s).replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
  H.domId = recordId => String(recordId).replace(/\./g, '-');

  /* ── direction ── */
  // ← is a Persian arrow: what it joins reads from right to left, even between two English words
  const FA = /[\u0600-\u06FF\u200C«»←]/, LATIN = /[A-Za-z]/;
  const LTR = ' lang="en" dir="ltr"', span = html => '<span class="en"' + LTR + '>' + html + '</span>';
  const textOf = t => t.tokens ? t.tokens.map(textOf).join('') : t.type === 'br' ? ' ' : String(t.text != null ? t.text : t.raw || '');
  const allText = tokens => (tokens || []).map(textOf).join('');
  const isEnglish = s => LATIN.test(s) && !FA.test(s);

  /** Inline tokens → HTML, each run of English in one LTR span. `bare`: the block itself is already LTR. */
  function inline(parser, tokens, bare) {
    const out = toks => parser.parseInline(toks);
    const all = allText(tokens);
    if (!LATIN.test(all)) return out(tokens);
    if (!FA.test(all)) return bare ? out(tokens) : span(out(tokens));
    // pieces: a text token is cut where Persian starts and ends; ✗ and ✓ end a run too (each example stands alone)
    const pieces = [];
    tokens.forEach(t => {
      if (t.type === 'text' && !t.tokens) (String(t.text).match(/[\u0600-\u06FF\u200C«»←✗✓]+|[^\u0600-\u06FF\u200C«»←✗✓]+/g) || []).forEach(s =>
        pieces.push({ tok: Object.assign({}, t, { raw: s, text: s }), s: s, text: true, fa: /[\u0600-\u06FF\u200C«»←✗✓]/.test(s) }));
      else pieces.push({ tok: t, s: textOf(t), fa: t.type === 'br' || t.type === 'html' || FA.test(textOf(t)) });
    });
    let html = '', run = [], opens = true;       // opens: the run starts the block
    const cut = (p, s) => Object.assign({}, p.tok, { raw: s, text: s });
    const flush = () => {
      if (!run.length) return;
      if (!run.some(p => LATIN.test(p.s))) { html += out(run.map(p => p.tok)); run = []; return; }
      // neutral ends (spaces, brackets, stops) belong to the Persian sentence around the run
      const before = [], after = [];
      while (run[0].text && !LATIN.test(run[0].s) && !/__/.test(run[0].s)) before.push(run.shift().tok);
      while (run[run.length - 1].text && !LATIN.test(run[run.length - 1].s) && !/^[+\d%]/.test(run[run.length - 1].s)) after.unshift(run.pop().tok);
      const a = run[0];
      if (a.text) {
        const i = a.s.search(/(\d+- )?(__|\d*[A-Za-z])/);
        if (i > 0) { before.push(cut(a, a.s.slice(0, i))); a.s = a.s.slice(i); a.tok = cut(a, a.s); }
      }
      const z = run[run.length - 1];
      if (z.text) {
        let k = z.s.match(/^[\s\S]*[A-Za-z0-9+%]/); k = k ? k[0].length : 0;
        const body = run.map(p => p.s).join(''), kept = body.slice(0, body.length - (z.s.length - k));
        if (z.s[k] === ')' && kept.split('(').length > kept.split(')').length) k++;      // a bracket opened inside closes inside
        const stop = opens && z.s.slice(k).match(/^[.?!]+(?=\s|$)/);       // an English sentence, then a Persian note
        if (stop) k += stop[0].length;
        if (k < z.s.length) { after.unshift(cut(z, z.s.slice(k))); z.s = z.s.slice(0, k); z.tok = cut(z, z.s); }
      }
      html += (before.length ? out(before) : '') + span(out(run.map(p => p.tok))) + (after.length ? out(after) : '');
      run = [];
    };
    pieces.forEach(p => { if (p.fa) { flush(); opens = p.tok.type === 'br'; html += out([p.tok]); } else run.push(p); });
    flush();
    return html;
  }

  /** «فارسی — English» → { fa, en } in Markdown; no English part → { fa } */
  function halves(md) {
    const i = md.lastIndexOf(' — ');
    return i > 0 && FA.test(md.slice(0, i)) && isEnglish(md.slice(i + 3)) ? { fa: md.slice(0, i), en: md.slice(i + 3) } : { fa: md, en: '' };
  }

  /** A Markdown engine; `onHeading(depth, { fa, en })` → { id, level } for each heading, in order. */
  function engine(onHeading) {
    // breaks: the renderer writes one line per example (in a quote), so a new line is a new line
    const m = new (M().Marked)({ gfm: true, breaks: true });
    const lex = s => M().Lexer.lexInline(s);
    const block = (self, tag, tok) => {
      const en = isEnglish(allText(tok.tokens));
      return '<' + tag + (en ? LTR : '') + '>' + inline(self.parser, tok.tokens, en) + '</' + tag + '>';
    };
    const titled = (parser, h) => inline(parser, lex(h.fa)) + (h.en ? ' <span class="h-en"' + LTR + '>' + inline(parser, lex(h.en), true) + '</span>' : '');
    m.use({ renderer: {
      heading(tok) {
        const h = halves(tok.text), at = onHeading(tok.depth, { fa: plain(this.parser.parseInline(lex(h.fa))), en: plain(this.parser.parseInline(lex(h.en))) });
        return '<h' + at.level + ' id="' + esc(at.id) + '" tabindex="-1">' + titled(this.parser, h) + '</h' + at.level + '>\n';
      },
      paragraph(tok) { return block(this, 'p', tok) + '\n'; },
      text(tok) {
        if (tok.tokens) return inline(this.parser, tok.tokens);
        return tok.escaped ? tok.text : esc(tok.text).replace(/&amp;(#\d+|#x[\da-f]+|\w+);/gi, '&$1;');
      },
      strong(tok) { return '<strong>' + (FA.test(allText(tok.tokens)) ? inline(this.parser, tok.tokens) : this.parser.parseInline(tok.tokens)) + '</strong>'; },
      em(tok) { return '<em>' + (FA.test(allText(tok.tokens)) ? inline(this.parser, tok.tokens) : this.parser.parseInline(tok.tokens)) + '</em>'; },
      code(tok) {
        const lang = (tok.lang || '').trim();
        return '<pre class="code' + (lang ? ' code-' + esc(lang) : '') + '"' + (lang ? ' data-lang="' + esc(lang) + '"' : '') +
          ' dir="ltr"><code>' + esc(tok.text) + '</code></pre>\n';
      },
      table(tok) {     // tables scroll on their own on a narrow screen instead of widening the page
        const cell = (c, tag) => { const en = isEnglish(allText(c.tokens)); return '<' + tag + (en ? LTR : '') + (c.align ? ' style="text-align:' + c.align + '"' : '') + '>' + inline(this.parser, c.tokens, en) + '</' + tag + '>'; };
        return '<div class="table-wrap"><table>\n<thead><tr>' + tok.header.map(c => cell(c, 'th')).join('') + '</tr></thead>\n<tbody>' +
          tok.rows.map(r => '<tr>' + r.map(c => cell(c, 'td')).join('') + '</tr>').join('\n') + '</tbody></table></div>\n';
      }
    } });
    m.titled = md => titled(new (M().Parser)(m.defaults), halves(md));
    return m;
  }

  /** The handbook's Markdown without the cover and its page break (they serve PDF/DOCX). */
  H.body = function (md) {
    const brk = '\n\n' + R().PAGE_BREAK + '\n\n', i = md.indexOf(brk);
    return i >= 0 && /^<table[\s>]/.test(md) ? md.slice(i + brk.length) : md;
  };

  const lessonDom = (series, n) => series + '-L' + String(n).padStart(2, '0');
  const isUnit = u => u.type === 'lesson' || u.type === 'section';

  /** The Markdown cut at its H2s, one per record of the data: { front: [md…], frontUnits, units: [{ u, md }] } */
  function split(files, id) {
    const f = files[id];
    if (!f || f.kind !== 'handbook') return null;
    const md = H.body(R().render(files, { id: id, kind: 'handbook' }).md);
    const cuts = md.split(/\n(?=## )/), intro = cuts.shift(), us = f.units;
    if (cuts.length !== us.length) throw new Error(id + ': ' + cuts.length + ' parts in the Markdown, ' + us.length + ' records in the data');
    const listed = ((R().series(id[0]).handbooks || []).find(h => h.id === id) || {}).lessons || [];
    us.forEach((u, i) => {
      if (u.type !== 'lesson') return;
      if (!listed.some(l => l.id === u.id)) throw new Error(id + ': lesson ' + u.id + ' is not in the catalog');
      if (cuts[i].indexOf('## درس ' + u.n + ':') !== 0) throw new Error(id + ': part ' + (i + 1) + ' is not lesson ' + u.n);
    });
    const first = us.findIndex(isUnit), k = first < 0 ? us.length : first;
    // the header block ends at the H1; the H1 itself is the cover data's title
    const h1 = intro.match(/(^|\n)# [^\n]*\n?/);
    return {
      intro: h1 ? intro.slice(h1.index + h1[0].length) : intro,
      front: us.slice(0, k).map((u, i) => ({ u: u, md: cuts[i] })),
      units: us.slice(k).map((u, i) => ({ u: u, md: cuts[k + i] }))
    };
  }

  /** Markdown → { lead, parts, sections }: a new part at every heading of depth `at`; `up` levels are taken off. */
  function convert(md, at, up, idFor) {
    const sections = [], parts = []; let opened = null;
    const m = engine((depth, h) => {
      const s = { id: idFor(depth, h.fa), level: depth - up, text: h.fa + (h.en ? ' — ' + h.en : '') };
      sections.push(s); opened = opened || { id: s.id, fa: h.fa, en: h.en };
      return s;
    });
    const groups = [[]];
    m.lexer(md).forEach(t => { if (t.type === 'heading' && t.depth === at) groups.push([]); groups[groups.length - 1].push(t); });
    const html = groups.map((g, i) => {
      while (g.length && /^(hr|space)$/.test(g[g.length - 1].type)) g.pop();     // the rule between two parts
      opened = null;
      const out = m.parser(g);
      if (i) parts.push(Object.assign({}, opened, { html: out }));
      return out;
    });
    return { lead: html[0], parts: parts, sections: sections };
  }

  const heading = md => md.slice(0, (md + '\n').indexOf('\n')).replace(/^## /, '');
  const say = md => { const h = halves(md), p = s => plain(M().parseInline(s)); return { fa: p(h.fa), en: p(h.en) }; };

  function unitPage(x) {
    const dom = H.domId(x.u.id), head = heading(x.md); let k = 0;
    const c = convert(x.md.slice(x.md.indexOf('\n') < 0 ? x.md.length : x.md.indexOf('\n') + 1), 3, 1, (depth, fa) => {
      const num = depth === 3 && x.u.type === 'lesson' && fa.match(/^\d+\.(\d+)\s/);
      return num ? dom + '-' + num[1] : dom + '-h' + (++k);
    });
    // a grammar lesson's sound note names the pronunciation lessons that teach the same thing: link them
    c.parts.forEach(p => {
      p.html = p.html.replace(/(🔗 <strong>[^<]*<\/strong> درس(?:‌های)? تلفظ )([\d، و]+)/g, (m, a, list) => a + list.replace(/\d+/g, n => '<a href="?u=' + lessonDom('P', n) + '">' + n + '</a>'));
    });
    const h = say(head);
    return { id: x.u.id, dom: dom, type: x.u.type, n: x.u.n, title: x.u.title, heading: h, headingHtml: engine().titled(head),
      lead: c.lead, parts: c.parts, sections: [{ id: dom, level: 1, text: h.fa + (h.en ? ' — ' + h.en : '') }].concat(c.sections) };
  }
  function frontPage(id, s) {
    let i = -1, k = 0;
    const c = convert([s.intro].concat(s.front.map(x => x.md)).join('\n\n'), 2, 0, depth => {
      if (depth === 2) { i++; k = 0; return H.domId(s.front[i].u.id); }
      return (i < 0 ? id : H.domId(s.front[i].u.id)) + '-h' + (++k);
    });
    return { id: id, dom: id, type: 'handbook', heading: null, headingHtml: '', lead: c.lead, parts: c.parts, sections: c.sections };
  }

  H.list = function (files, id) {
    const s = split(files, id);
    return s && s.units.map(x => ({ id: x.u.id, dom: H.domId(x.u.id), type: x.u.type, n: x.u.n, title: x.u.title, label: say(heading(x.md)) }));
  };
  H.page = function (files, id, dom) {
    const s = split(files, id);
    if (!s) return null;
    if (dom === id) return frontPage(id, s);
    const x = s.units.find(u => H.domId(u.u.id) === dom);
    return x ? unitPage(x) : null;
  };
  H.handbook = function (files, id) {
    const s = split(files, id);
    return s && { id: id, title: files[id].title, cover: R().coverData(files, id), front: frontPage(id, s), units: s.units.map(unitPage) };
  };

  H.path = function (files) {
    const books = s => (R().series(s).handbooks || []).filter(h => files[h.id]), G = books('G'), P = books('P');
    const end = h => files[h.id].units.filter(u => u.type === 'review').map(u => H.domId(u.id));
    const of = {}; P.forEach(h => (h.lessons || []).forEach((l, i, all) => { of[l.n] = { l: l, h: h, first: !i, last: i === all.length - 1 }; }));
    const stages = [], order = [], entry = l => ({ id: l.id, dom: H.domId(l.id), n: l.n, title: l.title });
    G.forEach((g, k) => {
      const lessons = g.lessons || [];
      stages.push({ g: g, p: P[k], rows: lessons.map(l => {
        if (!of[l.n]) throw new Error(l.id + ': no pronunciation lesson ' + l.n);
        return { n: l.n, g: entry(l), p: entry(of[l.n].l) };
      }) });
      if (!lessons.length) [g, P[k]].forEach(h => order.push(h.id, ...files[h.id].units.map(u => H.domId(u.id))));
      lessons.forEach((l, i) => {
        const p = of[l.n];
        if (!i) order.push(g.id);
        order.push(H.domId(l.id));
        if (p.first) order.push(p.h.id);
        order.push(H.domId(p.l.id));
        if (p.last) order.push(...end(p.h));
        if (i === lessons.length - 1) order.push(...end(g));
      });
    });
    return { stages: stages, order: order };
  };

  root.EFLHtml = H;
})(typeof window !== 'undefined' ? window : globalThis);
