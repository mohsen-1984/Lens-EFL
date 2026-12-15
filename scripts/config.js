/**
 * LensSite — the site's one config object: the addresses and every behaviour knob of the page chrome (navigation
 * chrome v4: header, drawer, nav-row, scroll-spy, dot-nav, footer). scripts/chrome.js reads only from here; change a
 * value here, not in the script. Classic script, loaded after data/registry.js and data/C00-core.js, before every
 * other site script.
 *
 * The release number is not here: its one source is release in data/registry.js (tools/check-version.js).
 */
(function (g) {
    'use strict';
    var R = (g.EFL && g.EFL.registry) || {}, C = (g.EFL && g.EFL.files && g.EFL.files.C00) || {}, H = C.header || {};
    var repo = 'https://github.com/mohsen-1984/Lens-EFL', kelk = 'https://mohsen-1984.github.io/kelk/', contact = (C.cover && C.cover.contact && C.cover.contact.email) || '';
    g.LensSite = {
        siteUrl: 'https://mohsen-1984.github.io/Lens-EFL/',
        repoUrl: repo,
        kelkUrl: kelk,
        // the downloads are attached to the release of this version (.github/workflows/downloads.yml)
        downloads: repo + '/releases/download/v' + R.release + '/',
        release: R.release || '',
        storagePrefix: 'lens.',

        // navigation chrome v4 (assets: the guide in docs/ of the navigation chrome template) — every knob
        chrome: {
            languages: ['fa'],                         // the site is Persian only; no language control
            defaultLang: 'fa',
            langControl: 'segmented',
            menu: { position: 'start', always: true },
            drawer: { side: 'auto', layer: 'over-nav-row' },
            homeLink: true,
            navPlacement: 'auto',
            navOverflow: 'nav-row',
            ladder: ['nav-tight', 'nav-short', 'nav-overflow', 'link-icon', 'brand-version',
                     'secondary-to-drawer', 'controls-tight', 'brand-dept', 'brand-short', 'brand-ellipsis', 'brand-mark'],
            brand: { minVisibleChars: 8, href: '' },   // href: where the brand leads; '' = the top of this page
            mobileFloor: null,
            // the badge links to this version's release on GitHub
            version: { text: R.release || '', header: true, footer: true, href: R.release ? repo + '/releases/tag/v' + R.release : '' },
            footer: { show: true, repo: repo, kelk: kelk, creditLinks: { 'کلک (Kelk)': kelk }, contact: contact ? 'mailto:' + contact : '', license: repo + '/blob/main/LICENSE-CONTENT.md' },
            dotnav: 'auto',
            spy: { line: 0.30, offset: 16, lockMs: 1200 }
        },

        // the chrome's words; the brand comes from C00's header. nav: the home page's sections, in order
        content: {
            fa: {
                org: (H.brand && H.brand.fa) || 'لنز', orgShort: (H.brand && H.brand.fa) || 'لنز',
                dept: (H.title && H.title.fa) || '',
                // what the logo means: the card under the header's mark (D-045)
                logoTip: 'نشان لنز یک عینک است با دو عدسی: یکی فارسی و یکی انگلیسی. جای هم‌پوشانی دو عدسی، به رنگ مرجانی، همان دریچه‌ای است که این جزوه‌ها از آن نگاه می‌کنند: آنچه از فارسی می‌دانی کمک می‌کند انگلیسی را ببینی. نام «لنز» هم از همین عدسی است: English through the Lens of Persian.',
                skip: 'پرش به محتوا', repo: 'GitHub',
                foot: { languages: 'زبان‌ها', repo: 'کد و داده در GitHub', kelk: 'PDF و Word با کلک (Kelk)', contact: 'تماس', license: 'مجوز محتوا (CC BY-SA 4.0)',
                        credits: 'لنز — Lens EFL · رایگان و آزاد · PDF و Word ساختهٔ کلک (Kelk)' },
                aria: { home: 'خانه', logo: 'نشان لنز: چرا عینک؟', openMenu: 'باز کردن منو', closeMenu: 'بستن منو', menuDialog: 'منوی ناوبری',
                        primaryNav: 'ناوبری اصلی', drawerNav: 'پیوندهای منو', sectionNav: 'ناوبری بخش‌ها',
                        repo: 'کد و داده در GitHub', toggleTheme: 'تعویض روشن و تیره', language: 'زبان',
                        switchTo: 'تغییر به {x}', version: 'نسخهٔ {x}', footerNav: 'پیوندهای سایت' },
                nav: [
                    { id: 'path', label: 'جزوه‌ها', short: 'جزوه‌ها' },
                    { id: 'who', label: 'برای چه کسی', short: 'مخاطب' },
                    { id: 'download', label: 'دریافت', short: 'دریافت' },
                    { id: 'make', label: 'سازندگان', short: 'سازندگان' }
                ]
            }
        },
        // the reader (read.html): what differs from the chrome above, and its words
        reader: {
            page: 'read.html', start: 'G01',
            // the text size: steps of the reader's text, remembered per browser (lens.textSize)
            textSizes: [0.9, 1, 1.1, 1.2, 1.35], textSize: 1,
            // «report a problem on this page»: a mail to the author, the page's id in its subject
            report: { email: contact, subject: 'Lens EFL: {id}' },
            chrome: { brand: { href: 'index.html' } },
            fa: { topLink: 'آغاز صفحه', home: 'خانه', path: 'جای این صفحه', prev: 'قبلی', next: 'بعدی', contents: 'فهرست این جزوه',
                  lessons: 'درس‌ها', sections: 'بخش‌ها', after: 'پس از درس‌ها', series: 'جزوه‌های این سری', files: 'دریافت این جزوه',
                  print: 'چاپ', handbookPage: 'آغاز و فهرست جزوه', turn: 'صفحهٔ قبل و بعد',
                  rail: 'مسیر درس‌ها', railNote: 'یک درس گرامر، بعد درس تلفظ هم‌شماره', G: 'گرامر', P: 'تلفظ', stage: 'جزوهٔ {n}', foundations: 'مبانی',
                  partner: { G: 'همتای گرامر', P: 'همتای تلفظ' }, lesson: { G: 'درس گرامر {n}', P: 'درس تلفظ {n}' }, step: 'قدم بعد در مسیر',
                  smaller: 'متن کوچک‌تر', larger: 'متن بزرگ‌تر', textSize: 'اندازهٔ متن',
                  report: 'اشکالی در این صفحه دیدی؟ گزارش بده', reportBody: 'صفحه: {url}\n\nچه اشکالی دیدی؟\n',
                  missing: 'این صفحه پیدا نشد. از فهرست جزوه‌ها شروع کن.' }
        },
        // header actions, one list: primary never leaves the header; secondary may move into the drawer
        actions: [
            { id: 'repo', tier: 'secondary', kind: 'link', icon: 'i-code', label: 'repo', aria: 'repo', href: repo },
            { id: 'theme', tier: 'primary', kind: 'theme' },
            { id: 'lang', tier: 'primary', kind: 'lang' }
        ]
    };
})(window);
