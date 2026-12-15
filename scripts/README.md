# scripts/

The web pages' own scripts. Code that Node also runs lives in `lib/`; the content comes from `data/`; the styles are in
[`../styles/`](../styles/README.md).

| File | What it is |
|---|---|
| `config.js` | `window.LensSite`: the one config object — addresses, every knob of the page chrome, the chrome's words and header actions. Change behavior here, not in the scripts. The release number is read from `data/registry.js`, never written here. |
| `chrome.js` | The page chrome: navigation chrome v4 (header with brand and version badge, nav and nav-row, drawer, scroll-spy and dot-nav, footer), ported from the template's reference implementation without its playground. Reads only `LensSite`; exposes `window.NavChrome` (`checks()` runs its self-checks). The version badge links to its release; the credits line's named parts link to their sites. |
| `read.js` | The reader, `read.html?u=<unit>`: one unit of a handbook per page, the header from the cover data, the unit's parts as the chrome's nav, the paired path (rail or drawer, partner, next step), previous and next, the text size (A− / A+, remembered) and the «report a problem» link. Its words and settings: `LensSite.reader`. |
| `home.js` | The home page's parts: the lens demo (C00's contrast types), the paired path (the catalog), the download bundles. |

`404.html` (the repository's root) is the page GitHub Pages serves at a wrong address: the chrome with no sections, and
ways back.

A page loads, in order: `data/registry.js`, the data files it needs (`data/C00-core.js` at least), `scripts/config.js`,
its own script, then `scripts/chrome.js`. Its sections are `section.doc` with the ids of `LensSite.content.fa.nav`, and
the hero is `#top`. `node tools/headless-site.js` sweeps every page at 12 widths in both themes.
