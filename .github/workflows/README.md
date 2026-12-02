# .github/workflows/

| Workflow | When | What it checks |
|---|---|---|
| `check.yml` | every push to any branch, every pull request | the checker (0 errors, 0 warnings), `out/` matches the data, `build.html` in headless Chrome gives the same Markdown, the cover rules fire (`tests/cover.test.js`), the release number agrees everywhere; on a branch other than `main`, the handbooks' Markdown as the artifact `markdown` |
| `downloads.yml` | a push to a branch other than `main`, or a pull request, that touches `data/`, `lib/`, `out/` or `tools/`; a published release; by hand (*Run workflow*) | builds the ten handbooks as Markdown, PDF and DOCX with the pinned Kelk, plus one zip per format; on a branch the artifact `downloads`, on a release the files attached to it (only if the tag is `v` + `release` in `data/registry.js`) |
