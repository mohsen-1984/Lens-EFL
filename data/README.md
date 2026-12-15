# data/

The only source of content. Every handbook, rule document and index is generated from these files; edit nothing in
`out/` by hand. See [`CONTRIBUTING.md`](../CONTRIBUTING.md), *Content*, for the authoring rules.

- `registry.js` — the central index: the Series Bible (`C00-*`), the series conventions (`G00`, `P00`) and the catalog
  (series → handbook → lesson). `release` here is the one source of the release number.
- `C00-core.js`, `C00-schema.js`, `C00-assets.js` — rules shared by both series, the record shapes, colors and logos.
- `G00-conventions.js`, `P00-conventions.js` — each series' own rules.
- `G01-…` to `G05-…`, `P01-…` to `P05-…` — one file per handbook, each under 250 KB.
- `ids-baseline.js` — every record Id ever published; the checker fails if one disappears or is reused.
- `cmudict-subset.js` — the CMUdict words the pronunciation check uses (BSD-style license in its header).

Files are plain scripts (not JSON) so the pages work from `file://`. A changed file raises its own `meta.version`.
