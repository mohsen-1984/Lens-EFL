# tools/

Node scripts (Node 22+); the same code the browser runs, loaded from `lib/` and `data/`.

| Command | What it does |
|---|---|
| `node tools/check.js [report.md]` | The checker; exits 1 on any error or warning. |
| `node tools/render.js [outDir]` | Writes every ready file's Markdown (default `out/`). |
| `node tools/render.js --verify` | Writes nothing; exits 1 if `out/` differs from the data. |
| `node tools/check-version.js` | Checks that every place showing the release number (handbook headers, README, CHANGELOG, `index.html`) says what `release` in `data/registry.js` says. |
| `node tools/headless-build.js` | Opens `build.html` in headless Chrome from `file://`; checks it renders the same Markdown and gets the same checker result. Needs `google-chrome` (or `CHROME=path`). |

`load.js` is the shared loader the others require.
