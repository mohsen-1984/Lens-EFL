# .github/workflows/

| Workflow | When | What it checks |
|---|---|---|
| `check.yml` | every pull request, every push to `main` | the checker (0 errors, 0 warnings), `out/` matches the data, `build.html` in headless Chrome gives the same Markdown, the release number agrees everywhere; on a PR, the handbooks' Markdown as the artifact `markdown` |
