# styles/

The web pages' styles, built on tokens (D-044). A page links them in this order: `tokens.css`, `base.css`,
`chrome.css`, then its own.

| File | What it is |
|---|---|
| `tokens.css` | Every value: primitives (the palette), semantic roles per theme (`--color-bg`, `--color-text`, `--color-primary`, `--color-accent` …), component tokens (footer, dots); type, space, radius, motion and layers. Nothing else holds a color. |
| `base.css` | Fonts, the reset, the focus ring, icons, the skip link. |
| `chrome.css` | Navigation chrome v4: header, nav-row, drawer, dot-nav, footer, the page-width contract. |
| `home.css` | The home page. |
| `read.css` | The reader: the handbook header from the cover data, the lesson's text, the path rail, the print sheet. |

**Colors, 60-30-10.** The main color fills the page, the second marks links, headings, primary buttons and the footer,
the accent (coral) is kept for calls to action and the marks that say «here» (active nav, dots, focus). Coral is never
text: on the light page it is a fill under dark text, and `--color-accent-strong` draws the marks. Danger and success
are colors of their own, never the accent. Only the cover header (`--cover-*`, from the data) and the series' colors
(`--series-g`, `--series-p`) come from elsewhere.

**Rules.** A component uses semantic or component tokens, never a primitive or a hex value (the print sheet is the
exception: it sets the light theme's roles). A new text or indicator color pair goes into `tests/contrast.test.js`.
