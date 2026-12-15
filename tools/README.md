# tools/

Node scripts (Node 22+); the same code the browser runs, loaded from `lib/` and `data/`.

| Command | What it does |
|---|---|
| `node tools/check.js [report.md]` | The checker; exits 1 on any error or warning. |
| `node tools/render.js [outDir]` | Writes every ready file's Markdown (default `out/`). |
| `node tools/render.js --verify` | Writes nothing; exits 1 if `out/` differs from the data. |
| `node tools/check-version.js` | Checks that every place showing the release number (handbook headers, README, CHANGELOG, `index.html`) says what `release` in `data/registry.js` says. |
| `node tools/headless-build.js` | Opens `build.html` in headless Chrome from `file://`; checks it renders the same Markdown and gets the same checker result. Needs `google-chrome` (or `CHROME=path`). |
| `node tools/headless-site.js [--shots dir]` | Sweeps the site's pages in headless Chrome from `file://`: 12 widths × top and middle × light and dark, the navigation chrome's self-checks (`NavChrome.checks()`), Home and the brand going to the top; then every page of the reader at 360 px, in order, the text size and the report link; the 404 page; `--shots` saves screenshots and two lessons printed to PDF. |
| `node tools/downloads.js --kelk <dir> [--out dist]` | Builds the downloads: each handbook's Markdown, PDF and DOCX, made by Kelk's own page in headless Chrome (Kelk's defaults; the header and footer from `EFLRender.pageFrame`). `.github/workflows/downloads.yml` runs it and makes the three zips. |

`fonts/lens-serif.sh` makes `assets/fonts/LensSerif-*.woff` from Google Fonts' Source Serif 4 download (needs
fonttools); run it only to change the cut.

`load.js` is the shared loader the others require; `cdp.js` the small Chrome DevTools Protocol client the headless
tools share.

## Kelk

`kelk.json` pins Kelk exactly: its version, the release zip's address and its SHA-256. The workflow refuses a zip
with another checksum, and `downloads.js` refuses a Kelk that reports another version. Upgrading is a deliberate
change of these three values in one PR, with the downloads artifact looked at by eye. Kelk's rules for designed
tables, page breaks and the cover are its `lib/DESIGNED.md` at that version.
