# out/

Generated Markdown — never edit by hand. `node tools/render.js` writes it from `data/`; CI fails if it is stale.

- `G01-…` to `G05-…`, `P01-…` to `P05-…` — the ten handbooks.
- `C00-core.md`, `C00-schema.md`, `C00-assets.md`, `G00-conventions.md`, `P00-conventions.md` — the rule documents
  (the series' full specification).
- `check-report.md` — the checker's report (`node tools/check.js out/check-report.md`).
