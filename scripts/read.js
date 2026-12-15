/**
 * The web reader (read.html): one unit of a handbook per page — ?u=G-L01 (a lesson), ?u=G01-S05 (a section of a
 * foundations handbook), ?u=G02-REV (a part after the lessons) — or a handbook's own page, ?u=G02: its introduction
 * and contents. The text is lib/Html.js's, the header is the cover data. Runs before scripts/chrome.js: it makes the
 * page's parts the chrome's nav, so the nav-row, the drawer and the dots follow the reader through the lesson.
 */
(function () {
  'use strict';
  var SITE = window.LensSite, RD = SITE.reader, T = RD.fa, H = window.EFLHtml, R = window.EFLRender, C = SITE.content.fa;
  var main = document.getElementById('main');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var en = function (s, cls) { return s ? '<span class="' + (cls || 'en') + '" lang="en" dir="ltr">' + esc(s) + '</span>' : ''; };
  var url = function (dom) { return RD.page + '?u=' + encodeURIComponent(dom); };
  // a nav label: the heading without its number and emoji
  var short = function (s) { return s.replace(/^[\d.]+\s+/, '').replace(/^[^\p{L}\p{N}«]+/u, ''); };

  // the chrome on this page
  Object.keys(RD.chrome).forEach(function (k) { SITE.chrome[k] = Object.assign({}, SITE.chrome[k], RD.chrome[k]); });
  C.topLink = T.topLink; C.nav = [];

  R.assemble(window.EFL);
  var files = EFL.files, asked = H.domId((new URLSearchParams(location.search).get('u') || RD.start).trim());

  /* ── where the page is: its handbook, and the pages before and after it in the series ── */
  function find(dom) {
    var found = null;
    (EFL.registry.catalog || []).forEach(function (s) {
      (s.handbooks || []).forEach(function (hb, i) {
        if (found || !files[hb.id]) return;
        var own = dom === hb.id, has = own || files[hb.id].units.some(function (u) { return H.domId(u.id) === dom; });
        if (has) found = { hb: hb, all: s.handbooks, i: i };
      });
    });
    return found;
  }
  var at = find(asked), page = at && H.page(files, at.hb.id, asked);
  if (at && !page) {                                     // a part of the handbook's own page (G02-START)
    page = H.page(files, at.hb.id, at.hb.id);
    if (!location.hash) location.hash = asked;
  }
  if (!page) {
    document.getElementById('top').innerHTML = '<h1 tabindex="-1">' + esc(T.missing) + '</h1><p><a href="index.html#path">' + esc(T.home) + '</a></p>';
    return;
  }

  var hb = at.hb, units = H.list(files, hb.id), cover = R.coverData(files, hb.id), own = page.type === 'handbook';
  var k = own ? -1 : units.findIndex(function (u) { return u.dom === page.dom; });
  var bookLink = function (b) { return b && files[b.id] ? { dom: b.id, fa: R.coverData(files, b.id).kicker.fa + ': ' + b.title.fa } : null; };
  var unitLink = function (u) { return u && { dom: u.dom, fa: u.label.fa }; };
  var prev, next = unitLink(units[k + 1]) || bookLink(at.all[at.i + 1]);
  if (!own) prev = unitLink(units[k - 1]) || { dom: hb.id, fa: T.handbookPage };
  else if (at.all[at.i - 1]) {
    var before = H.list(files, at.all[at.i - 1].id);
    prev = unitLink(before[before.length - 1]);
  }

  /* ── the header: the cover's colors, number and titles; on the handbook's page also its five steps and files ── */
  var col = cover.colors, stem = (hb.out || '').replace(/\.md$/, '');
  var band = '<div class="band' + (own ? ' band--full' : '') + '">' +
    '<span class="band__n" aria-hidden="true">' + cover.n + '</span><div class="band__t"><span class="band__k">' + esc(cover.kicker.fa) + '</span>' +
    (own ? '<h1 tabindex="-1">' + esc(cover.title.fa) + '</h1>' : '<a class="band__name" href="' + url(hb.id) + '">' + esc(cover.title.fa) + '</a>') +
    en(cover.title.en, 'band__en') + (own ? en(cover.kicker.en, 'band__k') : '') + '</div></div>';
  var steps = own ? '<nav class="steps" aria-label="' + esc(T.series) + '"><ol>' + cover.steps.map(function (s, i) {
    return '<li style="--step:' + col.steps[i % col.steps.length] + '"><a href="' + url(at.all[i].id) + '"' + (s.at === 'current' ? ' aria-current="page"' : '') + '><b>' + esc(s.label) + '</b> ' + esc(s.title) + '</a></li>';
  }).join('') + '</ol></nav>' : '';
  var crumbs = '<nav class="crumbs" aria-label="' + esc(T.path) + '"><a href="index.html">' + esc(T.home) + '</a>' +
    (own ? '' : '<a href="' + url(hb.id) + '">' + esc(cover.kicker.fa) + '</a>') +
    '<span aria-current="page">' + esc(own ? cover.kicker.fa : page.heading.fa) + '</span>' +
    '<span class="tools"><span class="size" role="group" aria-label="' + esc(T.textSize) + '"><button type="button" id="smaller" aria-label="' + esc(T.smaller) + '" title="' + esc(T.smaller) + '">A−</button><button type="button" id="larger" aria-label="' + esc(T.larger) + '" title="' + esc(T.larger) + '">A+</button></span>' +
    '<button type="button" class="print" id="print">' + esc(T.print) + '</button></span></nav>';
  var links = own ? '<p class="get">' + esc(T.files) + ': ' + [['pdf', 'PDF'], ['docx', 'Word'], ['md', 'Markdown']].map(function (f) {
    return '<a href="' + SITE.downloads + stem + '.' + f[0] + '" lang="en">' + f[1] + '</a>';
  }).join(' · ') + '</p>' : '';

  /* ── the handbook's contents ── */
  function contents() {
    var group = function (title, list) {
      return list.length ? '<h3>' + esc(title) + '</h3><ol class="toc">' + list.map(function (u) {
        return '<li><a href="' + url(u.dom) + '">' + esc(u.label.fa) + en(u.label.en) + '</a></li>';
      }).join('') + '</ol>' : '';
    };
    var of = function (test) { return units.filter(test); };
    return group(T.lessons, of(function (u) { return u.type === 'lesson'; })) + group(T.sections, of(function (u) { return u.type === 'section'; })) +
      group(T.after, of(function (u) { return u.type !== 'lesson' && u.type !== 'section'; }));
  }

  /* ── the paired path (D-042): the rail beside the text, the same in the drawer on a narrow screen; the partner
        under the title; the next step of the walk at the end ── */
  var path = H.path(files), fill = function (t, n) { return t.replace('{n}', n); };
  var node = function (s, dom, text) {
    return '<a class="rail__' + s.toLowerCase() + '" href="' + url(dom) + '"' + (dom === page.dom ? ' aria-current="page"' : '') + '><span class="sr-only">' + esc(T[s]) + ': </span>' + esc(text) + '</a>';
  };
  var row = null;
  path.stages.forEach(function (s) { s.rows.forEach(function (r) { if (r.g.dom === page.dom || r.p.dom === page.dom) row = r; }); });
  function rail() {
    return '<p class="rail__key"><span class="rail__g">' + esc(T.G) + '</span><span class="rail__p">' + esc(T.P) + '</span></p><p class="rail__note">' + esc(T.railNote) + '</p>' +
      path.stages.map(function (s) {
        var open = row ? s.rows.indexOf(row) >= 0 : s.g.n === hb.n;
        return '<details' + (open ? ' open' : '') + '><summary>' + esc(fill(T.stage, s.g.n)) + (s.rows.length ? ' <small>' + s.rows[0].n + ' تا ' + s.rows[s.rows.length - 1].n + '</small>' : ' <small>' + esc(T.foundations) + '</small>') + '</summary><ol>' +
          '<li class="rail__books"><b aria-hidden="true"></b>' + node('G', s.g.id, s.g.title.fa) + node('P', s.p.id, s.p.title.fa) + '</li>' +
          s.rows.map(function (r) {
            return '<li' + (r === row ? ' class="is-here"' : '') + '><b>' + r.n + '</b>' + node('G', r.g.dom, plain(r.g.title.fa)) + node('P', r.p.dom, plain(r.p.title.fa)) + '</li>';
          }).join('') + '</ol></details>';
      }).join('');
  }
  function plain(md) { return md.replace(/[*`]/g, ''); }
  // any page of the walk by its id: { dom, fa }
  function named(dom) {
    var a = dom && find(dom);
    if (!a) return null;
    if (dom === a.hb.id) return bookLink(a.hb);
    var u = H.list(files, a.hb.id).filter(function (x) { return x.dom === dom; })[0];
    return u && { dom: dom, fa: u.type === 'lesson' ? fill(T.lesson[dom[0]], u.n) + ': ' + plain(u.title.fa) : u.label.fa + ' (' + R.coverData(files, a.hb.id).kicker.fa + ')' };
  }
  var other = page.dom[0] === 'G' ? 'P' : 'G', mate = row && named(row[other.toLowerCase()].dom);
  var partner = mate ? '<p class="partner partner--' + other.toLowerCase() + '">' + esc(T.partner[other]) + ': <a href="' + url(mate.dom) + '">' + esc(mate.fa) + '</a></p>' : '';
  var here = path.order.indexOf(page.dom), step = here >= 0 ? named(path.order[here + 1]) : null;
  if (step && next && step.dom === next.dom) step = null;         // the same as "next"

  /* ── reading comfort: the text size, remembered; a report of a problem on this page ── */
  function reportLink() {
    var r = RD.report || {};
    if (!r.email) return '';
    var href = 'mailto:' + r.email + '?subject=' + encodeURIComponent(r.subject.replace('{id}', page.dom)) +
      '&body=' + encodeURIComponent(T.reportBody.replace('{url}', SITE.siteUrl + url(page.dom)));
    return '<p class="report"><a href="' + esc(href) + '">' + esc(T.report) + '</a></p>';
  }
  var KEY = SITE.storagePrefix + 'textSize', sizes = RD.textSizes;
  var size = parseFloat((function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } })()) || RD.textSize;
  if (sizes.indexOf(size) < 0) size = RD.textSize;
  function setSize(s) {
    size = s;
    document.documentElement.style.setProperty('--reader-scale', s);
    try { localStorage.setItem(KEY, String(s)); } catch (e) { /* private mode: the size lasts this page only */ }
    var i = sizes.indexOf(s), a = document.getElementById('smaller'), b = document.getElementById('larger');
    if (a) { a.disabled = i <= 0; b.disabled = i >= sizes.length - 1; }
  }

  /* ── the page ── */
  var turn = function (x, cls, label) { return x ? '<a class="' + cls + '" rel="' + cls + '" href="' + url(x.dom) + '"><small>' + esc(label) + '</small>' + esc(x.fa) + '</a>' : '<span></span>'; };
  var parts = page.parts.map(function (p) {              // the id moves from the heading to its section: the chrome's spy reads sections
    return { id: p.id, label: short(p.fa), html: p.html.replace(' id="' + p.id + '"', '') };
  });
  if (own) parts.push({ id: hb.id + '-contents', label: T.contents, html: '<h2 tabindex="-1">' + esc(T.contents) + '</h2>' + contents() });

  ['dark', 'hero', 'number', 'title', 'soft', 'current'].forEach(function (c) { main.style.setProperty('--cover-' + c, col[c]); });
  main.className = 'reader';
  main.innerHTML = '<aside class="rail" aria-label="' + esc(T.rail) + '"><h2>' + esc(T.rail) + '</h2>' + rail() + '</aside><div class="page">' +
    '<div class="hero" id="top">' + crumbs + band + steps + links +
    (own ? '' : '<h1 class="unit-title" tabindex="-1">' + page.headingHtml + '</h1>' + partner) + '</div>' +
    (page.lead.trim() ? '<div class="text lead">' + page.lead + '</div>' : '') +
    parts.map(function (p) { return '<section class="doc text" id="' + p.id + '">' + p.html + '</section>'; }).join('') +
    reportLink() + '<nav class="turn" aria-label="' + esc(T.turn) + '">' + (step ? '<a class="step-next" href="' + url(step.dom) + '"><small>' + esc(T.step) + '</small>' + esc(step.fa) + '</a>' : '') + turn(prev, 'prev', T.prev) + turn(next, 'next', T.next) + '</nav></div>';
  document.getElementById('drawerPath').innerHTML = '<details class="rail"><summary>' + esc(T.rail) + '</summary>' + rail() + '</details>';
  var side = main.querySelector('.rail'), now = side.querySelector('.is-here') || side.querySelector('[aria-current]');
  if (now) side.scrollTop = now.getBoundingClientRect().top - side.getBoundingClientRect().top - side.clientHeight / 3;
  document.getElementById('print').addEventListener('click', function () { window.print(); });
  setSize(size);
  document.getElementById('smaller').addEventListener('click', function () { var i = sizes.indexOf(size); if (i > 0) setSize(sizes[i - 1]); });
  document.getElementById('larger').addEventListener('click', function () { var i = sizes.indexOf(size); if (i < sizes.length - 1) setSize(sizes[i + 1]); });
  document.title = (own ? cover.kicker.fa + ': ' + cover.title.fa : page.heading.fa) + ' · ' + cover.brand.fa + ' — ' + cover.brand.en;

  C.nav = parts.map(function (p) { return { id: p.id, label: p.label, short: p.label }; });
  if (!parts.length) SITE.chrome.dotnav = 'off';
})();
