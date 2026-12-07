# site/

The web pages' own scripts and styles. Code that Node also runs lives in `lib/`; the content comes from `data/`.

| File | What it is |
|---|---|
| `config.js` | `window.LensSite`: the one config object — addresses, every knob of the page chrome, the chrome's words and header actions. Change behaviour here, not in the scripts. The release number is read from `data/registry.js`, never written here. |
| `chrome.js` | The page chrome: navigation chrome v4 (header with brand and version badge, nav and nav-row, drawer, scroll-spy and dot-nav, footer), ported from the template's reference implementation without its playground. Reads only `LensSite`; exposes `window.NavChrome` (`checks()` runs its self-checks). |
| `shell.css` | The chrome's styles with Lens's fonts (Vazirmatn; Source Serif 4 for English runs) and colors as role tokens, light and dark; the page-width contract. |
| `read.js`, `read.css` | The reader, `read.html?u=<unit>`: one unit of a handbook per page, the header from the cover data, the unit's parts as the chrome's nav, the paired path (rail or drawer, partner, next step), previous and next, the print sheet. Its words and settings: `LensSite.reader`. |
| `home.js`, `home.css` | The home page's parts: the lens demo (C00's contrast types), the paired path (the catalog), the download bundles. |

A page loads, in order: `data/registry.js`, the data files it needs (`data/C00-core.js` at least), `site/config.js`,
its own script, then `site/chrome.js`. Its sections are `section.doc` with the ids of `LensSite.content.fa.nav`, and
the hero is `#top`. `node tools/headless-site.js` sweeps every page at 12 widths in both themes.
