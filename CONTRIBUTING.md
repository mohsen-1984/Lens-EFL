# Contributing to Lens EFL

How work is done in this repository, for anyone who changes it. The owner is
[@mohsen-1984](https://github.com/mohsen-1984): work is done on branches and pull requests; the owner merges and
releases. The release checklist is [`docs/RELEASING.md`](docs/RELEASING.md).

## The map

| Path | What it is |
|---|---|
| `index.html`, `read.html`, `scripts/`, `styles/`, `assets/` | The site (GitHub Pages serves the repository's root): the home page, the reader, their scripts (`scripts/config.js`, the one config object) and token-based styles, the logo |
| `build.html` | Build and check the handbooks in the browser |
| `data/` | The only source of content: the series' rules, the handbooks, the catalog (`registry.js`) |
| `out/` | The generated Markdown, never edited by hand |
| `lib/` | Renderer, checker and HTML renderer, for the browser and Node ([`lib/README.md`](lib/README.md)) |
| `vendor/` | Third-party code, pinned, never loaded from a CDN |
| `tools/`, `tests/` | Node and headless-Chrome scripts, and the tests ([`tools/README.md`](tools/README.md)) |
| `docs/ROADMAP.md`, `docs/BACKLOG.md` | The releases planned, in order; the open work not placed yet (Persian) |
| `docs/decisions/` | The decisions taken, one file each, `D-xxx` (Persian) |
| `docs/RELEASING.md` | The release checklist |

Every folder has a README saying what is in it.

## Principles

- **Content lives only in `data/`.** `out/` and the site are made from it. A changed data file raises its own
  `meta.version`; record Ids are permanent (`data/ids-baseline.js`) and are never reused.
- **Static and offline.** No server and no build step for the site: the data ship as `.js` files, so pages work
  from `file://`; every library is in `vendor/`.
- **Right to left first.** Persian is the page's language; English inside it is set left to right run by run
  (`lib/Html.js`).
- **Parametric.** A behavior of the site is a setting in `scripts/config.js`, with its default.
- **House style.** Plain, short sentences. English in code, comments, commit messages and the developer documents;
  Persian in `README.md`, `CHANGELOG.md`, the roadmap, the backlog and the decisions. Numerals in ASCII digits.

## Content

The series' rules are the generated documents in `out/` (`C00-core`, `C00-schema`, `C00-assets`, `G00`, `P00`).
Search them for a rule's id (`C.TYP.05`, `P.KEY.03` …); never read a rule document or a handbook data file whole (up
to 250 KB each). A rule shared by both series lives only in `C00`, a rule of one series only in its own rules, and a
lesson's title and level only in the catalog. American English throughout; a Latin comma between two English items,
even inside a Persian sentence (D-033).

## Commands

| Command | What it checks |
|---|---|
| `node tools/check.js` | Every rule over the data: 0 errors, 0 warnings |
| `node tools/render.js` · `--verify` | Writes `out/` · checks that `out/` matches the data |
| `node tools/check-version.js` | The release number agrees everywhere |
| `node tests/cover.test.js` | The cover rules fire on their cases |
| `node tests/html.test.js` | Every handbook converts to HTML, the same text letter for letter |
| `node tests/contrast.test.js` | Every text and indicator color pair of both themes meets WCAG AA; no raw color outside `styles/tokens.css` |
| `node tools/headless-site.js` | The site's pages at 12 widths, every reader page at 360 px |
| `node tools/headless-build.js` | `build.html` gives the same Markdown as Node |

CI runs them on every push to a branch (`.github/workflows/`): *check*, and *downloads* when the data, `lib/`,
`out/` or `tools/` changed. A new rule comes with a case that makes it fire.

## A change

1. **A branch from `main`**, named `<type>/<topic>` with the commit types below (`feat/reader-rail`,
   `fix/print-tables`, `docs/process`). Every pull request targets `main`. When one builds on another not merged yet,
   its text says so at the top, with the order to merge them.
2. **One pull request per batch, one commit per item.** Related low-risk items share a pull request, each in a commit
   of its own with its `CHANGELOG.md` line under `[Unreleased]`, so any one can be reverted alone. Content changes
   and risky work get pull requests of their own.
3. **Messages and titles** follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):
   `<type>(<scope>): <summary>`, lower case, no period. Types: `feat`, `fix`, `perf`, `refactor`, `docs`, `test`,
   `build`, `ci`, `chore`. Scopes: `content`, `grammar`, `pron`, `site`, `reader`, `brand`, `downloads`, `lib`,
   `tools`, `docs`. A release PR is `chore(release): x.y.z`. No version numbers or «(2/4)» counters in titles: a
   release's pull requests share its GitHub milestone. The body says what changed and why.
4. **The pull request** fills in the template: what it does, the checks run, what to check by eye. A change a
   reader sees comes with its built files as a GitHub Actions artifact.
5. **CI green**, then the owner merges with «Create a merge commit».

## Rules that keep the work safe

- **Private files stay private.** Files shared to show a problem never go into the repository — not the file, its
  name, its text or a quote from it — nor into commit messages, pull requests or issues.
- **Generated files** (`out/`) are written by `tools/render.js`, never by hand; CI says when one is stale.
- **No learner left behind.** A change that breaks a learner's saved progress or a record Id is a major release.

## Plans and decisions

A release's scope is agreed before its work starts and written in `docs/ROADMAP.md`; an item found on the way goes to
`docs/BACKLOG.md` (with its priority) unless it belongs to the release. A decision gets a record in `docs/decisions/`
in the [MADR](https://adr.github.io/madr/) form (context, decision, consequences) with the next `D-xxx`; a later record
supersedes it, and the old one is marked, never deleted.

## Releases

Versions follow [Semantic Versioning 2.0.0](https://semver.org/); `CHANGELOG.md` follows
[Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/). What raises which part, the release notes and the
steps: [`docs/RELEASING.md`](docs/RELEASING.md). The owner publishes, and only after the release pull request is
merged.
