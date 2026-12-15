/**
 * The home page's own parts, all from the data: the lens (C00's contrast types), the paired path (the catalog), the
 * download bundles and the release line. The chrome (header, drawer, spy, footer) is scripts/chrome.js.
 */
(function () {
  'use strict';
  /* Addresses from LensSite (scripts/config.js): the downloads are attached to this version's GitHub release. */
  var SITE = window.LensSite, REPO = SITE.repoUrl, DL = SITE.downloads;
  var R = (window.EFL && EFL.registry) || {}, rel = R.release || '';
  var C = (window.EFL && EFL.files && EFL.files.C00) || {};
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ── the lens: one example per contrast type; names and strategies come from C00 ── */
  var EX = {
    'CT.same':      { fa: 'و', en: 'and', note: 'همان کار، همان جا' },
    'CT.absentFa':  { fa: 'هوا سرده', en: '<mark>It</mark> <mark>is</mark> cold.', note: 'دو کلمه که فارسی لازم ندارد' },
    'CT.absentEn':  { fa: 'مردی که <s>باهاش</s> حرف زدم', en: 'the man I talked to', note: 'ضمیر اضافه' },
    'CT.oneToMany': { fa: 'او', en: '<mark>he</mark> / <mark>she</mark>', note: 'یک کلمه، دو انتخاب' },
    'CT.order':     { fa: 'ماشینِ قرمز', en: 'a <mark>red</mark> car', note: 'صفت پیش از اسم' }
  };
  var types = (C.contrastTypes || []).filter(function (t) { return EX[t.id]; });
  var g = $('glasses'), picker = $('picker');
  function show(i, animate) {
    var t = types[i], ex = EX[t.id];
    var paint = function () {
      $('say-fa').innerHTML = ex.fa + '<small>' + esc(ex.note) + '</small>';
      $('say-en').innerHTML = ex.en;
      $('ct-name').innerHTML = esc(t.title.fa) + ' <span class="en">' + esc(t.title.en) + '</span>';
      $('ct-what').textContent = (t.happensL || t.happens) + '.';
      $('ct-do').innerHTML = '<b>راهبرد:</b> ' + esc(t.strategy) + '.';
      g.classList.remove('swap');
    };
    [].forEach.call(picker.querySelectorAll('button'), function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return paint();
    g.classList.add('swap'); g.classList.remove('pulse'); void g.offsetWidth; g.classList.add('pulse');
    setTimeout(paint, 220);
  }
  types.forEach(function (t, i) {
    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.textContent = t.title.fa; b.addEventListener('click', function () { show(i, true); });
    li.appendChild(b); picker.appendChild(li);
  });
  if (types.length) show(types.length - 1, false);
  else $('glasses').closest('figure').hidden = true;

  function link(href, label, cls) {
    var a = document.createElement('a'); a.href = href; a.textContent = label; if (cls) a.className = cls;
    return a;
  }

  /* ── paired path, from the catalog ── */
  var series = {}; (R.catalog || []).forEach(function (s) { series[s.series] = s.handbooks || []; });
  var G = series.G || [], P = series.P || [], body = $('rails').tBodies[0];
  function cell(h, rail) {
    var td = document.createElement('td'); td.setAttribute('data-rail', rail);
    if (!h) return td;
    var stem = (h.out || '').replace(/\.md$/, ''), n = (h.lessons || []).length;
    var meta = n ? n + ' درس' : 'مبانی و نقشهٔ راه';
    if (h.level && h.level !== '—') meta += '، سطح ' + h.level;
    td.innerHTML = '<div class="hb-title">' + esc(h.title.fa) + '<span class="en">' + esc(h.title.en) + '</span></div><div class="hb-meta">' + esc(meta) + '</div>';
    var f = document.createElement('div'); f.className = 'files';
    f.appendChild(link(SITE.reader.page + '?u=' + h.id, 'بخوان', 'read'));
    f.appendChild(link(DL + stem + '.md', 'Markdown'));
    f.appendChild(link(DL + stem + '.pdf', 'PDF'));
    f.appendChild(link(DL + stem + '.docx', 'Word'));
    td.appendChild(f); return td;
  }
  for (var i = 0; i < Math.max(G.length, P.length); i++) {
    var tr = document.createElement('tr'), first = document.createElement('td');
    first.innerHTML = '<span class="step">' + (i + 1) + '</span>';
    tr.appendChild(first); tr.appendChild(cell(G[i], 'گرامر')); tr.appendChild(cell(P[i], 'تلفظ'));
    body.appendChild(tr);
  }

  /* ── bundles and fonts ── */
  var lessons = G.concat(P).reduce(function (a, h) { return a + (h.lessons || []).length; }, 0);
  var bundles = [
    ['md', 'Markdown', 'متن خام همهٔ ده جزوه؛ سبک، برای هر ویرایشگر و برای ساختن قالب‌های دیگر'],
    ['pdf', 'PDF', 'آمادهٔ چاپ و خواندن روی گوشی و تبلت'],
    ['docx', 'Word', 'برای ویرایش و بومی‌سازی؛ قلم در خود فایل است']
  ];
  bundles.forEach(function (b) {
    var li = document.createElement('li');
    li.innerHTML = '<div><b>' + b[1] + '، همهٔ جزوه‌ها</b><span>' + b[2] + '</span></div>';
    li.appendChild(link(DL + 'lens-efl-' + rel + '-' + b[0] + '.zip', 'دریافت zip'));
    $('bundles').appendChild(li);
  });

  if (REPO) $('repo-link').innerHTML = '، یا <a href="' + REPO + '" rel="noopener">کد و داده در GitHub</a>';
  $('release').textContent = 'نسخهٔ ' + rel + (R.updated ? '، ' + R.updated : '') + ' · ' + (G.length + P.length) + ' جزوه و ' + lessons + ' درس.';
})();
