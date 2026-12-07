# lib/

Code that both the browser and Node run. Classic scripts with no DOM: each sets one global on `window` (or
`globalThis` in Node).

| File | Global | What it does |
|---|---|---|
| `Render.js` | `EFLRender` | The renderer: data files to Markdown (`render`, `assemble`, `flat`); a handbook's cover (`coverData`, `cover`) and its PDF/DOCX running head and foot (`pageFrame`). |
| `Check.js` | `EFLCheck` | The checker: every rule over the data (`run`, `report`, `sizes`); the cover rules on their own (`coverOf`, `cover`). Rule ids are in the rule documents in `out/`. |

| `Html.js` | `EFLHtml` | A handbook as HTML for the web reader, from the renderer's own Markdown (via `vendor/marked`): the handbook's own page and one page per unit, ids from the record Ids (`G.L01` → `#G-L01`, section 1.3 → `#G-L01-3`), each English run in its own LTR span; the paired path (`path`). Needs every handbook's data. |

Load order: `data/registry.js`, `vendor/marked.umd.min_18.0.14.js`, then these, then the data files `registry.js` lists. `build.html` and
`tools/load.js` do exactly that; `read.html` loads the same without the checker. A change here must keep `out/` byte-identical unless
the change is meant to alter the Markdown: `node tools/render.js --verify` and `node tools/headless-build.js` say so.
