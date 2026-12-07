# lib/

Code that both the browser and Node run. Classic scripts with no DOM: each sets one global on `window` (or
`globalThis` in Node).

| File | Global | What it does |
|---|---|---|
| `Render.js` | `EFLRender` | The renderer: data files to Markdown (`render`, `assemble`, `flat`); a handbook's cover (`coverData`, `cover`) and its PDF/DOCX running head and foot (`pageFrame`). |
| `Check.js` | `EFLCheck` | The checker: every rule over the data (`run`, `report`, `sizes`); the cover rules on their own (`coverOf`, `cover`). Rule ids are in the rule documents in `out/`. |

| `Html.js` | `EFLHtml` | A handbook as HTML for the web reader, from the renderer's own Markdown (via `vendor/marked`): the front, one unit per lesson with ids from the record Ids (`G.L01` → `#G-L01`, section 1.3 → `#G-L01-3`), and the parts after the lessons; the cover data for the reader's header. |

Load order: `data/registry.js`, `vendor/marked.umd.min_18.0.14.js`, then these, then the data files `registry.js` lists. `build.html` and
`tools/load.js` do exactly that; the web reader (1.1.0) will too. A change here must keep `out/` byte-identical unless
the change is meant to alter the Markdown: `node tools/render.js --verify` and `node tools/headless-build.js` say so.
