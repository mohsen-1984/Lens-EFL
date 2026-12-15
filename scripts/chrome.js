/**
 * The page chrome — navigation chrome v4 (header with brand and version, nav and nav-row, drawer, scroll-spy and
 * dot-nav, footer), ported from the template's reference implementation with its playground and demo parts taken
 * out. Every knob comes from window.LensSite (scripts/config.js); the page brings its own sections (section.doc with
 * the ids of LensSite.content.<lang>.nav). Exposes window.NavChrome ({ update, setLanguage, drawer, state, checks }).
 */
(function () {
  'use strict';
  var SITE = window.LensSite;
  // the template's defaults; LensSite.chrome overrides them (configOf)
  var DEFAULTS = {
    languages: ['fa'], defaultLang: 'fa', langControl: 'segmented',
    menu: { position: 'start', always: true }, drawer: { side: 'auto', layer: 'over-nav-row' },
    homeLink: true, navPlacement: 'auto', navOverflow: 'nav-row',
    ladder: ['nav-tight', 'nav-short', 'nav-overflow', 'link-icon', 'brand-version', 'lang-short', 'secondary-to-drawer',
             'controls-tight', 'brand-dept', 'brand-short', 'brand-ellipsis', 'brand-mark'],
    brand: { minVisibleChars: 8, href: '' }, mobileFloor: null,
    version: { text: '', header: true, footer: true },
    footer: { show: true, repo: '', contact: '', license: '' },
    dotnav: 'auto', spy: { line: 0.30, offset: 16, lockMs: 1200 }
  };
  var ALL_STEPS = { 'nav-tight': 1, 'nav-short': 1, 'nav-overflow': 1, 'link-icon': 1, 'brand-version': 1, 'lang-short': 1,
    'secondary-to-drawer': 1, 'controls-tight': 1, 'brand-dept': 1, 'brand-short': 1, 'brand-ellipsis': 1, 'brand-mark': 1 };
  var LANGS = { fa: { dir: 'rtl', name: 'فارسی', code: 'FA' }, en: { dir: 'ltr', name: 'English', code: 'EN' } };
  var CONTENT = SITE.content, ACTIONS = SITE.actions;

  /* ---------------- helpers ---------------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(id, cls) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', 'ic' + (cls ? ' ' + cls : '')); s.setAttribute('aria-hidden', 'true');
    var u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#' + id);
    s.appendChild(u); return s;
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var NAV_STEPS = ['nav-tight', 'nav-short', 'nav-overflow'];
  var HOME_ID = 'top';                   // the hero's id: Home and the brand both go here (scroll position 0)
  // DEFAULTS + overrides, with v3 names mapped to v4 names
  function configOf(over) {
    var c = merge(DEFAULTS, over);
    if (c.navOverflow === 'scroll-row') c.navOverflow = 'nav-row';
    if (c.navPlacement !== 'nav-row') c.navPlacement = 'auto';
    return c;
  }
  function merge(base, over) {
    var out = clone(base);
    (function walk(t, s) {
      for (var k in s) {
        if (s[k] && typeof s[k] === 'object' && !Array.isArray(s[k]) && t[k] && typeof t[k] === 'object') walk(t[k], s[k]);
        else t[k] = s[k];
      }
    })(out, over || {});
    return out;
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function reducedMotion() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function isRTL() { return document.documentElement.dir === 'rtl'; }

  /* =====================================================================
     DEMO / TEMPLATE
     ===================================================================== */
  var S = { cfg: null, lang: 'en', c: null };
  // every nav rendering (navbar, nav-row, drawer, dot-nav, spy) reads this one list
  function navItems() {
    var c = S.c, top = c.topLink || c.aria.home, home = S.cfg.homeLink ? [{ id: HOME_ID, label: top, short: top }] : [];
    return home.concat(c.nav);
  }

  function initialConfig() { return configOf(SITE.chrome); }
  function pickLang(cfg) {
    var saved = store(SITE.storagePrefix + 'lang');
    if (saved && cfg.languages.indexOf(saved) >= 0) return saved;
    if (cfg.languages.indexOf(cfg.defaultLang) >= 0) return cfg.defaultLang;
    return cfg.languages[0] || 'en';
  }

  /* ---------------------------- render --------------------------------- */
  var chrome = {
    render: function () {
      var cfg = S.cfg, c = S.c = CONTENT[S.lang], root = document.documentElement;
      root.lang = S.lang; root.dir = LANGS[S.lang].dir;
      root.setAttribute('data-drawer-layer', cfg.drawer.layer);

      document.querySelectorAll('[data-i18n]').forEach(function (n) {
        var k = n.getAttribute('data-i18n'); if (c[k] != null) n.textContent = c[k];
      });
      $('brand').setAttribute('aria-label', c.aria.home);
      $('markBtn').setAttribute('aria-label', c.aria.logo);
      // English runs in the card are isolated, so the Persian sentence around them keeps its order
      var tip = $('markTip'); tip.textContent = '';
      String(c.logoTip || '').split(/([A-Za-z][A-Za-z ,'-]*[A-Za-z])/).forEach(function (part, i) {
        tip.appendChild(i % 2 ? el('bdi', { lang: 'en', dir: 'ltr' }, part) : document.createTextNode(part));
      });
      $('brand').setAttribute('href', cfg.brand.href || '#' + HOME_ID);
      $('siteNav').setAttribute('aria-label', c.aria.primaryNav);
      $('drawerNav').setAttribute('aria-label', c.aria.drawerNav);
      $('ncDrawer').setAttribute('aria-label', c.aria.menuDialog);
      $('drawerClose').setAttribute('aria-label', c.aria.closeMenu);
      $('menuBtn').setAttribute('aria-label', c.aria.openMenu);

      // menu button: real DOM position (start or end of the brand-row)
      var row = $('brandRow'), mb = $('menuBtn');
      if (cfg.menu.position === 'end') row.appendChild(mb); else row.insertBefore(mb, row.firstChild);
      // drawer side follows the menu unless overridden
      $('ncDrawer').setAttribute('data-side', cfg.drawer.side === 'auto' ? cfg.menu.position : cfg.drawer.side);

      // nav: container first (back in the brand-row, state reset with it), then fill
      var nav = $('siteNav'), dnav = $('drawerNav');
      $('navSlot').appendChild(nav);
      $('header').setAttribute('data-nav', 'brand-row');
      nav.innerHTML = ''; dnav.innerHTML = '';
      navItems().forEach(function (item) {
        var a = el('a', { href: '#' + item.id, class: 'navlink', 'data-spy': item.id });
        a.appendChild(el('span', { class: 'l-full' }, item.label));
        a.appendChild(el('span', { class: 'l-short', 'aria-hidden': 'true' }, item.short || item.label));
        a.addEventListener('click', onNavClick(item.id, false));
        nav.appendChild(a);
        var d = el('a', { href: '#' + item.id, class: 'drawer__link', 'data-spy': item.id }, item.label);
        d.addEventListener('click', onNavClick(item.id, true));
        dnav.appendChild(d);
      });

      // actions: header + drawer from the same list
      var ha = $('headerActions'), da = $('drawerActions');
      ha.innerHTML = ''; da.innerHTML = '';
      ACTIONS.forEach(function (act) {
        if (act.kind === 'lang') { var lc = langControl(); if (lc) ha.appendChild(lc); return; }
        ha.appendChild(actionNode(act, false));
        if (act.tier === 'secondary') da.appendChild(actionNode(act, true));
      });

      // version badge: one text, three places (header, drawer head, footer)
      var ver = cfg.version && cfg.version.text ? String(cfg.version.text) : '';
      [['brandVer', cfg.version.header], ['drawerVer', cfg.version.header], ['footVer', cfg.version.footer]].forEach(function (p) {
        var b = $(p[0]); b.textContent = ver ? 'v' + ver : '';
        if (cfg.version.href) b.setAttribute('href', cfg.version.href); else b.removeAttribute('href');
        b.hidden = !(ver && p[1]);
        if (ver) b.setAttribute('aria-label', c.aria.version.replace('{x}', ver)); else b.removeAttribute('aria-label');
      });

      // footer
      footer.render();

      // sections: the page's own markup (section.doc with ids matching the nav items)
    }
  };

  /* ---------------------------- footer ---------------------------------
     brand mark · name · version badge · tagline; links; one credits line   */
  var footer = {
    render: function () {
      var cfg = S.cfg, c = S.c, f = cfg.footer || {};
      $('footer').setAttribute('data-show', f.show === false ? 'off' : 'on');
      var nav = $('footerLinks'); nav.innerHTML = '';
      nav.setAttribute('aria-label', c.aria.footerNav);
      if (cfg.languages.length > 1) {
        var g = el('span', { class: 'footer-langs', role: 'group', 'aria-label': c.foot.languages });
        cfg.languages.forEach(function (code) {
          var a = el('a', { href: '#', lang: code, hreflang: code, 'aria-current': code === S.lang ? 'true' : null }, LANGS[code].name);
          a.addEventListener('click', function (e) { e.preventDefault(); if (code !== S.lang) setLanguage(code); });
          g.appendChild(a);
        });
        nav.appendChild(g);
      }
      [['repo', f.repo, true], ['kelk', f.kelk, true], ['contact', f.contact, false], ['license', f.license, true]].forEach(function (l) {
        if (!l[1]) return;
        var a = el('a', { href: l[1] }, c.foot[l[0]]);
        if (l[2]) { a.target = '_blank'; a.rel = 'noopener'; }
        nav.appendChild(a);
      });
      // the credits line: its named parts become links (foot.creditLinks: { 'words in the line': 'address' })
      var cr = $('footCredits'), text = c.foot.credits, links = f.creditLinks || {};
      cr.textContent = '';
      Object.keys(links).forEach(function (w) {
        var i = text.indexOf(w);
        if (i < 0) return;
        cr.appendChild(document.createTextNode(text.slice(0, i)));
        var a = el('a', { href: links[w], target: '_blank', rel: 'noopener' }, w);
        cr.appendChild(a); text = text.slice(i + w.length);
      });
      cr.appendChild(document.createTextNode(text));
    }
  };

  function actionNode(act, inDrawer) {
    var c = S.c, n;
    if (act.kind === 'link') {
      n = el('a', { class: 'link-action', href: act.href, 'data-tier': act.tier, 'aria-label': c.aria[act.aria] });
      if (/^https?:/.test(act.href)) { n.target = '_blank'; n.rel = 'noopener'; }
      n.appendChild(icon(act.icon));
      n.appendChild(el('span', { class: 'link-action__text' }, c[act.label]));
    } else if (act.kind === 'theme') {
      n = el('button', { type: 'button', class: 'icon-btn', 'data-tier': act.tier, 'aria-label': c.aria.toggleTheme });
      n.appendChild(icon('i-moon', 'ic-moon')); n.appendChild(icon('i-sun', 'ic-sun'));
      n.addEventListener('click', theme.toggle);
      return n;
    } else {
      n = el('button', { type: 'button', class: 'icon-btn' + (act.badge ? ' badge' : ''), 'data-tier': act.tier, 'aria-label': c.aria[act.aria] });
      n.appendChild(icon(act.icon));
    }
    if (inDrawer) n.addEventListener('click', function () { drawer.close(); });
    return n;
  }

  function langControl() {
    var cfg = S.cfg, c = S.c, langs = cfg.languages;
    if (langs.length < 2) return null;
    function labels(btn, code) {
      btn.appendChild(el('span', { class: 'lc-full', lang: code }, LANGS[code].name));
      btn.appendChild(el('span', { class: 'lc-short', lang: 'en', 'aria-hidden': 'true' }, LANGS[code].code));
    }
    if (cfg.langControl === 'toggle') {
      var next = langs[(langs.indexOf(S.lang) + 1) % langs.length];
      var b = el('button', { type: 'button', class: 'icon-btn lang-toggle', 'data-tier': 'primary',
                             'aria-label': c.aria.switchTo.replace('{x}', LANGS[next].name) });
      labels(b, next);
      b.addEventListener('click', function () { setLanguage(next); });
      return b;
    }
    var g = el('div', { class: 'lang-seg', role: 'group', 'aria-label': c.aria.language, 'data-tier': 'primary' });
    langs.forEach(function (code) {
      var btn = el('button', { type: 'button', 'aria-pressed': String(code === S.lang) });
      labels(btn, code);
      btn.addEventListener('click', function () { if (code !== S.lang) setLanguage(code); });
      g.appendChild(btn);
    });
    return g;
  }



  /* ---------------------------- headerfit -------------------------------
     One measured decision: apply ladder prefixes until the brand-row fits. */
  var fit = {
    _onResize: null, _raf: 0, state: { steps: [], nav: 'brand-row', menu: false, dotnav: 'off' },

    attach: function () {
      this.detach();
      var self = this;
      this._onResize = function () {
        if (self._raf) return;
        self._raf = requestAnimationFrame(function () { self._raf = 0; self.evaluate(); });
      };
      window.addEventListener('resize', this._onResize, { passive: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { self.evaluate(); });
      this.evaluate();
    },
    detach: function () {
      if (this._onResize) { window.removeEventListener('resize', this._onResize); this._onResize = null; }
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
    },

    // The brand-row fits when its content fits its box AND the box is not wider than the
    // visible page: if the page overflows, the fixed header grows with the layout
    // viewport, so the part past documentElement.clientWidth must be free slack.
    fits: function () {
      var r = $('brandRow'), vw = document.documentElement.clientWidth;
      var excess = Math.max(0, Math.ceil($('header').getBoundingClientRect().width - vw));
      // in RTL, scrollWidth leaves out the end padding: the row's last child must also end inside the padding
      var kids = Array.prototype.filter.call(r.children, function (n) { return n.getClientRects().length; });
      var last = kids[kids.length - 1].getBoundingClientRect(), box = r.getBoundingClientRect(), cs = getComputedStyle(r);
      var over = isRTL() ? box.left + parseFloat(cs.paddingLeft) - last.left : last.right - (box.right - parseFloat(cs.paddingRight));
      return r.scrollWidth + excess <= r.clientWidth + 2 && over <= 2;
    },

    apply: function (steps) {
      var h = $('header'), cfg = S.cfg, has = function (s) { return steps.indexOf(s) >= 0; };
      h.setAttribute('data-steps', steps.join(' '));
      var navMode = cfg.navPlacement === 'nav-row' ? 'nav-row'
                  : !has('nav-overflow') ? 'brand-row'
                  : (cfg.navOverflow === 'fold' ? 'folded' : 'nav-row');
      if (h.getAttribute('data-nav') !== navMode) {
        h.setAttribute('data-nav', navMode);
        (navMode === 'nav-row' ? $('navScroller') : $('navSlot')).appendChild($('siteNav'));
      }
      // the version needs a reachable home: once it leaves the header, the menu opens the drawer head
      var verMoved = !!(cfg.version && cfg.version.text && cfg.version.header) && (has('brand-version') || has('brand-mark'));
      var menuOn = cfg.menu.always || navMode === 'folded' || has('secondary-to-drawer') || verMoved;
      h.setAttribute('data-menu', menuOn ? 'on' : 'off');
      if (has('brand-ellipsis')) this.measureBrandMin(has('brand-short'), has('brand-version'));
      return { steps: steps.slice(), nav: navMode, menu: menuOn };
    },

    // Smallest brand width allowed by the ellipsis step:
    // mark + gap + first N chars + "…" (+ gap + version badge while it is still in the header)
    measureBrandMin: function (short, versionGone) {
      var text = short ? S.c.orgShort : S.c.org, n = S.cfg.brand.minVisibleChars;
      var m = $('brandMeasure');
      m.textContent = Array.from(text).length > n ? Array.from(text).slice(0, n).join('').trim() + '…' : text;
      var w = m.getBoundingClientRect().width;
      var mark = $('markBtn').getBoundingClientRect().width;
      var vb = $('brandVer'), ver = (!versionGone && !vb.hidden) ? vb.getBoundingClientRect().width + 11 : 0;
      $('header').style.setProperty('--brand-min', Math.ceil(mark + 10 + w + 1 + ver) + 'px');
    },

    evaluate: function () {
      var cfg = S.cfg, ladder = cfg.ladder.filter(function (s) {
        return ALL_STEPS[s] && !(cfg.navPlacement === 'nav-row' && NAV_STEPS.indexOf(s) >= 0);
      });
      var chosen;
      if (cfg.mobileFloor && window.innerWidth <= cfg.mobileFloor) {
        chosen = this.apply(ladder);
      } else {
        for (var k = 0; k <= ladder.length; k++) {
          chosen = this.apply(ladder.slice(0, k));      // synchronous: nothing paints in between
          if (this.fits()) break;
        }
      }
      this.state = chosen;

      // derived state
      var h = $('header');
      document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
      var dr = $('ncDrawer');
      dr.setAttribute('data-actions', chosen.steps.indexOf('secondary-to-drawer') >= 0 ? 'on' : 'off');
      // version has one home: header badge, or — once brand-version (or brand-mark) applies — the drawer head
      var verOn = !!(cfg.version && cfg.version.text && cfg.version.header);
      var verShed = chosen.steps.indexOf('brand-version') >= 0 || chosen.steps.indexOf('brand-mark') >= 0;
      dr.setAttribute('data-ver', verOn && verShed ? 'on' : 'off');
      dr.setAttribute('data-head', (cfg.drawer.layer === 'over-header' || chosen.steps.indexOf('brand-mark') >= 0 ||
                                    (verOn && verShed)) ? 'on' : 'off');
      if (!chosen.menu && drawer.isOpen()) drawer.close(true);
      navrow.update();
      dotnav.place();
      spy.recompute();
    }
  };

  /* ---------------------------- nav-row --------------------------------- */
  var navrow = {
    _raf: 0,
    init: function () {
      var sc = $('navScroller'), self = this;
      sc.addEventListener('scroll', function () {
        if (self._raf) return;
        self._raf = requestAnimationFrame(function () { self._raf = 0; self.update(); });
      }, { passive: true });
      document.querySelectorAll('.nav-arrow').forEach(function (b) {
        b.addEventListener('click', function () { self.page(b.getAttribute('data-dir')); });
      });
    },
    active: function () { return $('header').getAttribute('data-nav') === 'nav-row'; },
    update: function () {
      var row = $('navRow'), sc = $('navScroller');
      if (!this.active()) { row.classList.remove('can-start', 'can-end'); return; }
      var max = sc.scrollWidth - sc.clientWidth, pos = Math.abs(sc.scrollLeft);  // RTL scrollLeft is ≤ 0
      row.classList.toggle('can-start', pos > 1);
      row.classList.toggle('can-end', pos < max - 1);
    },
    page: function (which) {
      var sc = $('navScroller'), sign = (which === 'end' ? 1 : -1) * (isRTL() ? -1 : 1);
      sc.scrollBy({ left: sign * sc.clientWidth * 0.75, behavior: reducedMotion() ? 'auto' : 'smooth' });
    },
    reveal: function (link) {      // keep the active link visible in the nav-row
      if (!this.active() || !link) return;
      var sc = $('navScroller'), r = link.getBoundingClientRect(), s = sc.getBoundingClientRect();
      if (r.left >= s.left + 32 && r.right <= s.right - 32) return;
      sc.scrollBy({ left: (r.left + r.width / 2) - (s.left + s.width / 2), behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  };

  /* ---------------------------- dot-nav --------------------------------- */
  var dotnav = {
    el: null,
    build: function () {
      this.destroy();
      var c = S.c, n = el('nav', { class: 'dotnav', 'aria-label': c.aria.sectionNav });
      navItems().forEach(function (item) {
        var a = el('a', { class: 'dotnav__dot', href: '#' + item.id, 'data-spy': item.id, 'aria-label': item.label, title: item.label });
        a.addEventListener('click', onNavClick(item.id, false));
        n.appendChild(a);
      });
      $('footer').after(n); this.el = n;
      this.place();
    },
    destroy: function () { if (this.el) { this.el.remove(); this.el = null; } },
    // auto: show only if the gutter beside the content column can hold the rail
    place: function () {
      var mode = S.cfg.dotnav, b = document.body, v = 'off';
      if (mode === 'always') v = 'pad';
      else if (mode === 'auto' && this.el && !pageOverflows()) {   // a too-wide page fakes a gutter
        var main = $('main'), r = main.getBoundingClientRect(), cs = getComputedStyle(main);
        var vw = document.documentElement.clientWidth;
        var contentEnd = isRTL() ? r.left + parseFloat(cs.paddingLeft) : r.right - parseFloat(cs.paddingRight);
        var free = isRTL() ? contentEnd : vw - contentEnd;
        v = free >= 30 + 18 + 12 ? 'on' : 'off';
      }
      b.setAttribute('data-dotnav', v);
      fit.state.dotnav = v;
    }
  };

  function pageOverflows() { var d = document.documentElement; return d.scrollWidth > d.clientWidth + 1; }

  /* ---------------------------- drawer (<dialog>) ----------------------- */
  var drawer = (function () {
    var dlg = $('ncDrawer'), btn = $('menuBtn'), scrim = $('scrim'), lastFocus = null, closeTimer = 0;
    function layer() { return S.cfg.drawer.layer; }
    // over-header is the only modal layer; below-header and over-nav-row keep ☰ as the close control
    function isModal() { return layer() === 'over-header'; }
    function isOpen() { return dlg.classList.contains('is-open'); }
    function inertTargets() {
      var t = [$('navRow'), $('main'), $('footer'), document.querySelector('.skip')];
      Array.prototype.forEach.call($('brandRow').children, function (n) { if (n !== btn) t.push(n); });
      if (dotnav.el) t.push(dotnav.el);
      return t;
    }
    function setInert(on) { inertTargets().forEach(function (n) { if (n) n.inert = on; }); }
    function focusables() {
      var list = Array.prototype.filter.call(
        dlg.querySelectorAll('a[href], button:not([disabled]), summary'),
        function (n) { return n.offsetParent !== null || n.getClientRects().length; });
      return isModal() ? list : [btn].concat(list);
    }
    function open() {
      if (isOpen()) return;
      clearTimeout(closeTimer);
      lastFocus = document.activeElement;
      if (!dlg.open) { if (isModal()) dlg.showModal(); else dlg.show(); }
      if (!isModal()) { scrim.classList.add('show'); setInert(true); }
      void dlg.offsetWidth;                         // commit the off-screen position, then slide
      dlg.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', S.c.aria.closeMenu);
      document.documentElement.style.overflow = 'hidden';
      var active = dlg.querySelector('.drawer__link.is-active') || dlg.querySelector('.drawer__link');
      if (active) active.focus({ preventScroll: true });
    }
    function close(instant, keepFocus) {
      if (!isOpen()) return;
      dlg.classList.remove('is-open');
      scrim.classList.remove('show');
      setInert(false);
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', S.c.aria.openMenu);
      document.documentElement.style.overflow = '';
      var done = function () { if (!isOpen() && dlg.open) dlg.close(); };
      if (instant || reducedMotion()) done(); else closeTimer = setTimeout(done, 280);
      if (!keepFocus && lastFocus && lastFocus.isConnected && !lastFocus.inert) {
        var target = (lastFocus.offsetParent !== null) ? lastFocus : btn;
        if (target.offsetParent !== null) target.focus({ preventScroll: true });
      }
    }
    btn.addEventListener('click', function () { isOpen() ? close() : open(); });
    $('drawerClose').addEventListener('click', function () { close(); });
    scrim.addEventListener('click', function () { close(); });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(); });   // Esc on modal
    dlg.addEventListener('click', function (e) {                                      // ::backdrop click
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1], i = f.indexOf(document.activeElement);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); first.focus(); }
    });
    return { open: open, close: close, isOpen: isOpen };
  })();

  function onNavClick(id, fromDrawer) {
    return function (e) {
      e.preventDefault();
      if (fromDrawer) drawer.close(false, true);   // close first; focus goes to the section
      spy.goTo(id, true);
    };
  }

  /* ---------------------------- scroll-spy ------------------------------ */
  var spy = (function () {
    var ids = [], current = null, lockUntil = 0, raf = 0, onScroll = null, onScrollEnd = null;
    // activation line: a fraction of the viewport, but never above the header edge
    function lineY() {
      var hh = $('header').offsetHeight;
      return Math.max(hh + S.cfg.spy.offset + 1, window.innerHeight * S.cfg.spy.line);
    }
    function compute() {
      if (!ids.length) return null;
      var de = document.documentElement;
      if (window.scrollY + window.innerHeight >= de.scrollHeight - 4) return ids[ids.length - 1];
      var y = lineY(), active = ids[0];
      for (var i = 0; i < ids.length; i++) {
        var n = $(ids[i]); if (n && n.getBoundingClientRect().top <= y) active = ids[i];
      }
      return active;
    }
    function setActive(id) {
      if (id === current) return;
      current = id;
      document.querySelectorAll('.navlink, .drawer__link, .dotnav__dot').forEach(function (n) {
        var on = n.getAttribute('data-spy') === id;
        n.classList.toggle('is-active', on);
        if (on) n.setAttribute('aria-current', 'location'); else n.removeAttribute('aria-current');
      });
      navrow.reveal(document.querySelector('#navScroller .navlink.is-active'));
    }
    function goTo(id, focus, instant) {
      var t = $(id); if (!t) return;
      var behavior = (instant || reducedMotion()) ? 'auto' : 'smooth';
      lockUntil = Date.now() + S.cfg.spy.lockMs;
      if (id === HOME_ID) {                       // Home and brand: the very top, and a URL without a hash
        setActive(ids[0]);                        // 'top' with homeLink; else the first section
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
        window.scrollTo({ top: 0, behavior: behavior });
        if (focus) { var h1 = t.querySelector('h1'); if (h1) h1.focus({ preventScroll: true }); }
        return;
      }
      setActive(id);
      try { history.replaceState(null, '', '#' + id); } catch (e) {}
      t.scrollIntoView({ behavior: behavior, block: 'start' });
      if (focus) { var h = t.querySelector('h2'); if (h) h.focus({ preventScroll: true }); }
    }
    function bind() {
      onScroll = function () {
        if (raf) return;
        raf = requestAnimationFrame(function () { raf = 0; if (Date.now() < lockUntil) return; setActive(compute()); });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      if ('onscrollend' in window) {
        onScrollEnd = function () { lockUntil = 0; setActive(compute()); };
        window.addEventListener('scrollend', onScrollEnd, { passive: true });
      }
    }
    return {
      refresh: function () {
        this.teardown();
        ids = navItems().map(function (it) { return it.id; });
        current = null;
        dotnav.build();
        bind();
        setActive(compute());
      },
      teardown: function () {
        if (onScroll) { window.removeEventListener('scroll', onScroll); onScroll = null; }
        if (onScrollEnd) { window.removeEventListener('scrollend', onScrollEnd); onScrollEnd = null; }
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        lockUntil = 0;
        dotnav.destroy();
      },
      recompute: function () { if (onScroll && Date.now() >= lockUntil) setActive(compute()); },
      current: function () { return current; },
      compute: compute,
      goTo: goTo
    };
  })();

  /* ---------------------------- theme ----------------------------------- */
  var theme = {
    toggle: function () {
      var d = document.documentElement, n = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      d.setAttribute('data-theme', n); store(SITE.storagePrefix + 'theme', n);
    }
  };

  /* ---------------------------- lifecycle -------------------------------
     teardown → reset → rebuild (container-first) → re-read → restore place */
  function rebuild() {
    var keep = (window.scrollY > 0) ? spy.current() : null;
    drawer.close(true, true);
    spy.teardown(); fit.detach();                  // 1. teardown
    chrome.render();                               // 2–3. reset + rebuild
    fit.attach();                                  // 4. re-read sizes
    spy.refresh();
    if (keep && $(keep)) spy.goTo(keep, false, true);   // keep the reader's place
  }
  function setLanguage(l) { S.lang = l; store(SITE.storagePrefix + 'lang', l); rebuild(); }
  function updateConfig(cfg) {
    S.cfg = configOf(cfg);
    if (S.cfg.languages.indexOf(S.lang) < 0) S.lang = pickLang(S.cfg);
    rebuild();
  }

  /* ---------------------------- self-checks ----------------------------- */
  function checks() {
    var st = fit.state, out = [], vw = document.documentElement.clientWidth, mb = $('menuBtn');
    out.push({ name: 'Brand-row fits (no overflow)', ok: fit.fits() });
    var mr = mb.getBoundingClientRect();
    out.push({ name: 'Menu button fully inside viewport', ok: st.menu ? (mr.left >= 0 && mr.right <= vw && mr.width > 0) : null });
    out.push({ name: 'Folded nav is reachable via menu', ok: st.nav === 'folded' ? st.menu : null });
    if (st.menu) {
      var dSide = $('ncDrawer').getAttribute('data-side');
      var drawerLeft = (dSide === 'start') !== isRTL();
      var menuLeft = (mr.left + mr.width / 2) < vw / 2;
      out.push({ name: 'Drawer opens from the menu button’s edge', ok: drawerLeft === menuLeft });
    } else out.push({ name: 'Drawer opens from the menu button’s edge', ok: null });
    var org = document.querySelector('#brand .brand__org');
    var truncated = org.offsetParent !== null && org.scrollWidth > org.clientWidth + 1;
    out.push({ name: 'Brand truncates only via brand-ellipsis', ok: truncated ? st.steps.indexOf('brand-ellipsis') >= 0 : true });
    if (st.dotnav !== 'off' && dotnav.el) {
      var d = dotnav.el.getBoundingClientRect(), p = document.querySelector('section.doc p, section.doc').getBoundingClientRect();
      out.push({ name: 'Dot-nav does not cover content', ok: d.left >= p.right - 1 || d.right <= p.left + 1 });
    } else out.push({ name: 'Dot-nav does not cover content', ok: null });
    var secHidden = st.steps.indexOf('secondary-to-drawer') >= 0;
    out.push({ name: 'Secondary actions have one home', ok: secHidden === ($('ncDrawer').getAttribute('data-actions') === 'on') });
    var dup = S.c.nav.filter(function (it) { return document.querySelectorAll('[id="' + it.id + '"]').length !== 1; });
    out.push({ name: 'Section ids are unique in the document', ok: dup.length === 0 });
    var firstLink = document.querySelector('#siteNav .navlink'), firstDot = dotnav.el && dotnav.el.querySelector('.dotnav__dot');
    out.push({ name: 'Home is the first nav item and dot', ok: S.cfg.homeLink ?
      (!!firstLink && firstLink.getAttribute('data-spy') === HOME_ID && (!firstDot || firstDot.getAttribute('data-spy') === HOME_ID)) : null });
    out.push({ name: 'Active section matches the activation line', ok: spy.current() === spy.compute() });
    out.push({ name: 'Page is not wider than the viewport', ok: !pageOverflows() });
    var hv = $('brandVer'), inHeader = !hv.hidden && hv.getClientRects().length > 0 && hv.offsetParent !== null;
    var inDrawer = $('ncDrawer').getAttribute('data-ver') === 'on' && $('ncDrawer').getAttribute('data-head') === 'on';
    var verOn = !!(S.cfg.version.text && S.cfg.version.header);
    out.push({ name: 'Version has one home (header or drawer)', ok: verOn ? (inHeader !== inDrawer && (inHeader || st.menu)) : (!inHeader && !inDrawer) });
    var prim = Array.prototype.slice.call($('headerActions').querySelectorAll('[data-tier="primary"]'));
    out.push({ name: 'Primary actions stay in the header', ok: !$('drawerActions').querySelector('[data-tier="primary"]') &&
      prim.every(function (n) { return n.getClientRects().length > 0; }) && (!st.menu || mb.getClientRects().length > 0) });
    var small = Array.prototype.filter.call(document.querySelectorAll('#headerActions .lang-seg button, #headerActions .lang-toggle'),
      function (b) { var r = b.getBoundingClientRect(); return r.width < 24 || r.height < 24; });
    out.push({ name: 'Language buttons ≥ 24×24 px (WCAG 2.5.8)', ok: small.length === 0 });
    return out;
  }
  /* ---------------------------- the mark's card: what the logo means ----------------------------
     hover or keyboard focus shows it (CSS); a click or tap pins it open, a second click, Escape or a click
     elsewhere closes it — so it works on touch screens, where a button may never get focus (as in Nullpunkt) */
  var markTip = {
    init: function () {
      var b = $('markBtn'), wrap = b.parentNode;
      function set(open) { wrap.setAttribute('data-open', open ? 'on' : 'off'); b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
      set(false);
      b.addEventListener('click', function (e) { e.stopPropagation(); set(wrap.getAttribute('data-open') !== 'on'); });
      document.addEventListener('click', function () { if (wrap.getAttribute('data-open') === 'on') set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.getAttribute('data-open') === 'on') { set(false); b.focus(); } });
    }
  };

  /* ---------------------------- boot ------------------------------------ */
  S.cfg = initialConfig();
  S.lang = pickLang(S.cfg);
  navrow.init();
  markTip.init();
  $('brand').addEventListener('click', function (e) {
    if (S.cfg.brand.href) return;                // a page under the home page: the brand leads home
    e.preventDefault(); spy.goTo(HOME_ID, false);
  });
  chrome.render();
  fit.attach();
  spy.refresh();
  // deep link: sections are rendered by JS, so jump to the hash ourselves
  var h = decodeURIComponent(location.hash.slice(1));
  if (h && $(h) && $(h).classList.contains('doc')) spy.goTo(h, false, true);

  window.NavChrome = { update: updateConfig, setLanguage: setLanguage, drawer: drawer, state: function () { return fit.state; }, checks: checks };
})();
