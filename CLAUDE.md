# Lens EFL — working instructions for an assistant

The rules for everyone are in `CONTRIBUTING.md`; this file adds what an assistant's session needs.

@CONTRIBUTING.md

## Start here (a new session)

Read only what the task needs, in this order:

1. This file and `CONTRIBUTING.md`, all of them.
2. [`docs/ROADMAP.md`](docs/ROADMAP.md): the release being worked on, its pull requests in order and the decisions
   already taken for it. Its decisions are final: start without asking again. The open work is in
   [`docs/BACKLOG.md`](docs/BACKLOG.md); the standing decisions in [`docs/decisions/`](docs/decisions/) (search them,
   never read them whole).
3. [`CHANGELOG.md`](CHANGELOG.md): `[Unreleased]` and the newest release.
4. For the task at hand only:
   - content: the rule document it touches in `out/`, searched by the rule's id;
   - code: [`lib/README.md`](lib/README.md), [`tools/README.md`](tools/README.md), [`scripts/README.md`](scripts/README.md), [`styles/README.md`](styles/README.md);
   - covers and downloads: Kelk's `lib/docs/DESIGNED.md` at the pinned version (`tools/kelk.json`);
   - a release: [`docs/RELEASING.md`](docs/RELEASING.md).

## A session

- **One release per session.** The first round only proposes how the release is split into pull requests —
  branch, scope, main files, what each depends on — and writes no code. Then one pull request per round; the last
  is the release PR (the version, `CHANGELOG.md`, the release notes).
- **Keep each round trip small.** Open only the files and the parts the step needs; search before reading; report
  results in a few lines.
- **Keep green after every change**: every command in `CONTRIBUTING.md`, *Commands*.
- **What the environment cannot do** (the assistant's proxy): push to `main`, create releases or tags, change the
  repository's settings (Pages, About), read Actions settings. Create pull requests with `gh api
  repos/mohsen-1984/Lens-EFL/pulls --input pr.json`; read a branch's checks with `gh api
  repos/mohsen-1984/Lens-EFL/commits/<sha>/check-runs`.

## Working with the owner

- **Talk to the owner in Persian**, numerals in ASCII digits, the English term beside each Persian technical term.
- **The owner merges.** When every check is green, stop and say the pull request is ready to merge: its number and
  one line on what it does. Never merge, never push to `main`.
- **Tags, releases and deleting branches are the owner's steps.** For a release, give the notes ready to paste
  (`docs/RELEASING.md`, *Release notes format*) and point to its section 5, the steps click by click.
- **Publishing comes only after the release PR is merged.** When the release PR is green, say only that it is ready
  to merge. Once the owner says it is merged, say «the release PR is merged, now publish». Never mention publishing
  alongside any other pull request.
- **Visible changes come with artifacts**, with where to click. The owner checks by eye; do not spend long inspecting
  looks yourself.
- **Explain git and CI in plain words**: what to click, and what a check's result means. The owner uses GitHub's web
  pages, not the command line. Read a failed check's summary first, its full log only if needed.
- **No AI-specific documents** in the README, the roadmap or the backlog: this file is the place for an assistant's
  instructions.
