# .github/workflows/

| Workflow | When | What it checks |
|---|---|---|
| `check.yml` | every push to any branch, every pull request | the checker (0 errors, 0 warnings), `out/` matches the data, `build.html` in headless Chrome gives the same Markdown, the release number agrees everywhere; on a branch other than `main`, the handbooks' Markdown as the artifact `markdown` |
