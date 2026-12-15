# Releasing Lens EFL — checklist

## Versions

Lens EFL follows [Semantic Versioning 2.0.0](https://semver.org): `major.minor.patch`. The one source is `release` in
`data/registry.js`; `node tools/check-version.js` lists every other place that shows it. Each data file's
`meta.version` is the version of that data, separate from the release (D-034).

- **major** — breaks a learner's saved progress or a record Id (an Id removed or reused);
- **minor** — new features or content, backward compatible;
- **patch** — backward-compatible fixes only.

Refactors, documents, tests and tooling raise nothing by themselves; they ship with the next release. A published
release is never re-uploaded under the same number: a fix after it is a patch.

## The checklist

Go through it top to bottom for every release (x.y.z). A step that does not apply is ticked with a word why.
Sections 1–4 go into the release's pull request; section 5 is the owner's, click by click.

### 1. Version

- [ ] `data/registry.js` → `release: 'x.y.z'` and `updated: 'YYYY-MM-DD'` (the day the release is published).
- [ ] `node tools/check-version.js` — it lists every other place that must say the same and fails until they do.
- [ ] MAJOR if any record Id was removed or reused, or saved progress can no longer be read (`CLAUDE.md`, Versions).

### 2. Content and generated files

- [ ] `node tools/check.js` — 0 errors, 0 warnings; the waivers it reports are the ones intended.
- [ ] `node tools/render.js` then `node tools/render.js --verify`.
- [ ] `node tools/headless-build.js`.
- [ ] The downloads artifact of the release PR opened by eye: one PDF and one DOCX per series at least, cover and
      first body page.

### 3. Words

- [ ] `CHANGELOG.md`: `[Unreleased]` becomes `## [x.y.z] — YYYY-MM-DD` (the day the release is published) under a
      new empty `## [Unreleased]`; one sentence on what the release is about, then `### Added`, `### Changed`,
      `### Fixed`, `### Removed` as needed: what a learner or teacher notices first, not a work log.
- [ ] `README.md`: what the series holds, the downloads, the version line.
- [ ] `docs/ROADMAP.md`: the released version's section out, the next one marked «next»; `docs/BACKLOG.md`: done
      rows out, new findings in.
- [ ] `docs/decisions/`: every decision of the version has its record and its row in the index.
- [ ] The pull request is `chore(release): x.y.z`, in the version's milestone.
- [ ] The release notes below, in the release PR's description, ready to paste.

### 4. Checks

- [ ] A pull request to `main` with every CI check green.

### 5. Publishing (the owner)

**Publish only after the release PR is merged.** Until then `main` and the site still show the old version. The
assistant asks for publishing in one message of its own, after that merge.

On GitHub's web pages, click by click:

1. **Publish**: the repository's page → **Releases** (right side) → **Draft a new release** → **Choose a tag** → type
   `vx.y.z` → **Create new tag: vx.y.z on publish**; *Target*: `main` → *Release title*: `Lens EFL x.y.z` → paste
   the notes → leave *Set as a pre-release* unticked → **Publish release**.
2. **Wait for the downloads**: **Actions** → the run started by the release (a few minutes). When it is green, the
   release page lists the handbooks' PDF, DOCX and Markdown files and the three zips. If no run started, start it
   by hand: **Actions** → **downloads** → **Run workflow** → *tag*: `vx.y.z` → **Run workflow**. If it fails because
   the tag does not match `release` in `data/registry.js`, delete the release and the tag and publish again with the
   right tag.
3. **Check the site**: <https://mohsen-1984.github.io/Lens-EFL/> shows the new version, and its download links open
   the new files.
4. **Delete the merged branch**: on the merged PR's page → **Delete branch**.

## Release notes format

One sentence on what the release is about; five or so bullets, each a change a learner or teacher notices
(«Fixed: …» for fixes); a bullet *Known limitations* when there are some; then:

```text
Use it:

- Online: https://mohsen-1984.github.io/Lens-EFL/
- Downloads: the files below — each handbook as PDF, Word (DOCX) and Markdown, or all ten in one zip per format

Full notes: CHANGELOG.md
```
