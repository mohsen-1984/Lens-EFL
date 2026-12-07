# .github/workflows/

| Workflow | When | What it checks |
|---|---|---|
| `check.yml` | every push to any branch (a pull request shows its branch's run) | the checker (0 errors, 0 warnings), `out/` matches the data, `build.html` in headless Chrome gives the same Markdown, the cover rules fire (`tests/cover.test.js`), every handbook converts to HTML (`tests/html.test.js`), the site's pages pass the chrome's self-checks at 12 widths (`tools/headless-site.js`), the release number agrees everywhere; on a branch other than `main`, the handbooks' Markdown as the artifact `markdown` and screenshots of the site as `site` |
| `downloads.yml` | a push to a branch other than `main` that touches `data/`, `lib/`, `out/` or `tools/`; a published release; by hand (*Run workflow*, with a tag to attach to that release) | builds the ten handbooks as Markdown, PDF and DOCX with the pinned Kelk, plus one zip per format; on a branch the artifact `downloads`; on a release, or by hand with its tag, the files built from that tag and attached to it (only if the tag is `v` + `release` in `data/registry.js`) |
