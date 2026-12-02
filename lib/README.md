# lib/

Code that both the browser and Node run. Classic scripts with no DOM: each sets one global on `window` (or
`globalThis` in Node).

| File | Global | What it does |
|---|---|---|
| `Render.js` | `EFLRender` | The renderer: data files to Markdown (`render`, `assemble`, `flat`); a handbook's cover (`coverData`, `cover`) and its PDF/DOCX running head and foot (`pageFrame`). |
| `Check.js` | `EFLCheck` | The checker: every rule over the data (`run`, `report`, `sizes`); the cover rules on their own (`coverOf`, `cover`). Rule ids are in the rule documents in `out/`. |

Load order: `data/registry.js`, then these two, then the data files `registry.js` lists. `build.html` and
`tools/load.js` do exactly that; the web reader (1.1.0) will too. A change here must keep `out/` byte-identical unless
the change is meant to alter the Markdown: `node tools/render.js --verify` and `node tools/headless-build.js` say so.
