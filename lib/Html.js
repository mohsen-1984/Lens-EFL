/* lib/Html.js — EFLHtml: a handbook as HTML for the web reader, from the same Markdown EFLRender writes (so the web,
   the Markdown and Kelk's PDF/DOCX never say different things). No DOM: runs in the browser and in Node.

   Needs, loaded before it: vendor/marked.umd.min_18.0.14.js (GFM to HTML), lib/Render.js, the data.

   EFLHtml.handbook(files, id) → {
     id, title: { fa, en }, cover: EFLRender.coverData(…),          the reader draws its own header from the cover data
     front: { html, sections },                                       what comes before the first lesson
     units: [{ id: 'G.L01', n, title, html, sections }],              one per lesson, in catalog order
     back:  [{ id, title, html, sections }],                          the parts after the lessons (reviews, indexes),
   }                                                                  one per H2, id: 'back-G02-1' …
   sections: [{ id, level, text }] — every heading in that part, with the id its element carries.

   Ids: a lesson's heading carries its record Id with the dot as a dash (G.L01 → G-L01); its numbered sections
   "1.3 …" → G-L01-3; their sub-headings, and the headings of the front and of each back part, get the part's id
   plus a running number. The cover
   and the page-break line (for PDF/DOCX) are left out: the web shows the cover data its own way. */
(function (root) {
  'use strict';
  const H = {};
  const R = () => root.EFLRender, M = () => root.marked;

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = s => String(s).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
  const domId = recordId => String(recordId).replace(/\./g, '-');

  /** Markdown → { html, sections }; `idFor(level, text)` names each heading. */
  function convert(md, idFor) {
    const sections = [];
    const renderer = {
      heading(tok) {
        const inner = this.parser.parseInline(tok.tokens), text = plain(inner), id = idFor(tok.depth, text);
        sections.push({ id: id, level: tok.depth, text: text });
        return '<h' + tok.depth + ' id="' + esc(id) + '">' + inner + '</h' + tok.depth + '>\n';
      },
      code(tok) {
        const lang = (tok.lang || '').trim();
        return '<pre class="code' + (lang ? ' code-' + esc(lang) : '') + '"' + (lang ? ' data-lang="' + esc(lang) + '"' : '') +
          ' dir="ltr"><code>' + esc(tok.text) + '</code></pre>\n';
      },
      table(tok) {     // tables scroll on their own on a narrow screen instead of widening the page
        const cell = (c, tag) => '<' + tag + (c.align ? ' style="text-align:' + c.align + '"' : '') + '>' + this.parser.parseInline(c.tokens) + '</' + tag + '>';
        return '<div class="table-wrap"><table>\n<thead><tr>' + tok.header.map(c => cell(c, 'th')).join('') + '</tr></thead>\n<tbody>' +
          tok.rows.map(r => '<tr>' + r.map(c => cell(c, 'td')).join('') + '</tr>').join('\n') + '</tbody></table></div>\n';
      }
    };
    const m = new (M().Marked)({ gfm: true, breaks: false });
    m.use({ renderer: renderer });
    return { html: m.parse(md), sections: sections };
  }

  /** The handbook's Markdown without the cover and its page break (they serve PDF/DOCX). */
  H.body = function (md) {
    const brk = '\n\n' + R().PAGE_BREAK + '\n\n', i = md.indexOf(brk);
    return i >= 0 && /^<table[\s>]/.test(md) ? md.slice(i + brk.length) : md;
  };

  H.handbook = function (files, id) {
    const ser = R().series(id[0]), hb = (ser.handbooks || []).find(h => h.id === id);
    if (!hb || !files[id]) return null;
    const md = H.body(R().render(files, { id: id, kind: 'handbook' }).md);
    // split before every H2; the lessons are "## درس N: …", the H2s before the first lesson belong to the front,
    // those after the last lesson are the back parts
    const parts = md.split(/\n(?=## )/), isLesson = p => /^## درس \d+:/.test(p);
    const first = parts.findIndex(isLesson);
    let last = -1; parts.forEach((p, i) => { if (isLesson(p)) last = i; });
    const front = (first < 0 ? parts : parts.slice(0, first)).join('\n');
    const lessons = first < 0 ? [] : parts.slice(first, last + 1), backs = first < 0 ? [] : parts.slice(last + 1);
    const byN = {}; (hb.lessons || []).forEach(l => { byN[l.n] = l; });
    const frontId = 'front-' + domId(id); let fk = 0;
    const out = {
      id: id, title: hb.title, cover: R().coverData(files, id),
      front: convert(front, () => frontId + '-' + (++fk)),
      units: [], back: []
    };
    // an H2 between two lessons that is not a lesson stays with the lesson before it
    const units = []; lessons.forEach(p => { if (isLesson(p) || !units.length) units.push(p); else units[units.length - 1] += '\n' + p; });
    units.forEach(part => {
      const n = parseInt(part.match(/^## درس (\d+):/)[1], 10), rec = byN[n];
      if (!rec) throw new Error(id + ': lesson ' + n + ' is not in the catalog');
      const base = domId(rec.id); let k = 0;
      const conv = convert(part, (level, text) => {
        if (level === 2) return base;
        const num = level === 3 && text.match(/^\d+\.(\d+)\s/);
        return num ? base + '-' + num[1] : base + '-h' + (++k);
      });
      out.units.push({ id: rec.id, n: n, title: rec.title, html: conv.html, sections: conv.sections });
    });
    backs.forEach((part, i) => {
      const bid = 'back-' + domId(id) + '-' + (i + 1); let k = 0;
      const conv = convert(part, () => k++ ? bid + '-' + k : bid);
      out.back.push({ id: bid, title: conv.sections[0] ? conv.sections[0].text : '', html: conv.html, sections: conv.sections });
    });
    return out;
  };

  root.EFLHtml = H;
})(typeof window !== 'undefined' ? window : globalThis);
