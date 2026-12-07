# Lens EFL — how we work

For anyone (person or AI assistant) picking up work on this repository. The release checklist is
[`docs/RELEASING.md`](docs/RELEASING.md); the rules of the series are the generated documents in [`out/`](out/README.md)
(`C00-*`, `G00`, `P00`); why things are as they are is in [`DECISIONS.md`](DECISIONS.md). The owner is
[@mohsen-1984](https://github.com/mohsen-1984).

## Start here (a new session)

Read only what the task needs, in this order:

1. **This file**, all of it.
2. **[`TODO.md`](TODO.md)** — one table in priority order; the top rows are the work at hand. Decisions recorded in
   `DECISIONS.md` are final: start without asking again.
3. **[`CHANGELOG.md`](CHANGELOG.md)**: the newest section — what changed last.
4. For the task at hand only:
   - content: [`CONTRIBUTING.md`](CONTRIBUTING.md), then the rule document it touches in `out/` — search for the rule's
     id (`C.TYP.05`, `P.KEY.03` …), never read a rule document or a handbook data file whole (up to 250 KB each);
   - code: [`lib/README.md`](lib/README.md), [`tools/README.md`](tools/README.md);
   - covers and downloads: Kelk's `lib/DESIGNED.md` at the pinned version (see `tools/README.md`);
   - a release: [`docs/RELEASING.md`](docs/RELEASING.md).

## The layout

The repository root is the GitHub Pages root (`main`, folder `/`). `index.html` (the home page), `read.html` (the reader), `build.html` (build
and check in the browser), `lib/` (renderer, checker and HTML renderer: browser and Node), `vendor/` (pinned third-party code), `data/` (the only source of content),
`out/` (generated Markdown), `assets/brand/` (the logo), `docs/` (documents about the project, not pages), `tools/`
(Node and headless Chrome). `site/` holds the pages' own scripts and styles and `site/config.js`, the one config object (navigation chrome
v4's knobs included); code Node also runs stays in `lib/`. Every folder has a `README.md`. Decision D-035.

## The agreements

1. **Branches and pull requests; the owner merges.** One pull request per round, on its own branch, CI green. The
   owner merges, tags and deletes branches. Never push to `main`.
2. **Talk to the owner in Persian**, numerals in ASCII digits, the English term beside each Persian technical term.
   The owner works on GitHub's web pages: explain git and CI steps in plain words, click by click.
3. **Write like the repository.** Code, comments, commit messages, PR texts and the developer documents (this file,
   `docs/`, the folders' READMEs) are in English, plain and short. The Persian documents (`README.md`,
   `DECISIONS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `TODO.md`) stay Persian. The handbooks' text follows the series'
   own rules (`C00-core`, `G00`, `P00`).
4. **Content lives only in `data/`.** `out/` is generated and never edited by hand; a changed data file raises its own
   `meta.version`. Record Ids are permanent (`data/ids-baseline.js`).
5. **After every change**, keep green: `node tools/check.js` (0 errors, 0 warnings) · `node tools/render.js --verify` · `node tools/check-version.js` · `node tests/cover.test.js` · `node tests/html.test.js` · `node tools/headless-site.js` ·
   `node tools/headless-build.js`. A new rule comes with a case that makes it fire.
6. **Visible changes come with artifacts.** A PR that changes what a reader sees (a handbook, a cover, a page, a
   download) gives the owner the built files as a GitHub Actions artifact, with where to click. The owner checks by
   eye; do not spend long inspecting looks yourself.
7. **Decisions go into `DECISIONS.md`** as new D-ids; a superseded decision is marked, never deleted.
8. **Private files stay private.** Files the owner shares to show a problem never go into the repository — not the
   file, its name, its text or a quote — nor into commit messages or PR texts.
9. **Keep each round trip small.** Open only the files and parts a step needs; search before reading; report results
   in a few lines.
10. **What this environment cannot do** (the assistant's proxy): push to `main`, create releases or tags, change
    repository settings (Pages, About), read Actions settings. Create pull requests with `gh api
    repos/mohsen-1984/Lens-EFL/pulls --input pr.json`. The workflows run on every push to a branch (a
    pull request shows its branch's run); read results with `gh api
    repos/mohsen-1984/Lens-EFL/commits/<sha>/check-runs`.

## Versions

Three-part semver; the one source is `release` in `data/registry.js`, checked everywhere it appears.

- **MAJOR** — breaks a learner's saved progress or a record Id (an Id removed or reused).
- **MINOR** — new features or content.
- **PATCH** — fixes.

Each data file's `meta.version` (and the registry's own `version`) is the version of that data, separate from the
release (D-034). The last PR of every version is the release PR: it carries the paste-ready release notes
([format](docs/RELEASING.md#release-notes-format)).

Plan: 1.0.0 infrastructure, covers and downloads · 1.1.0 web reader · 1.2.0 interaction and Web Speech · 1.3.0
search, indexes, offline zip, polish. What each holds is in `TODO.md`.
