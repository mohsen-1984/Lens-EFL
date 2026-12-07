# vendor/

Third-party code the pages and tools load as is, each file pinned by the version in its name. Credited in
[`THIRD_PARTY.md`](../THIRD_PARTY.md). Upgrading is a deliberate change of one file, with the tests run.

| File | What for | Licence |
|---|---|---|
| `marked.umd.min_18.0.14.js` | GFM to HTML for the web reader (`lib/Html.js`); the same build Kelk 3.9.1 vendors, so the web and Kelk's PDF/DOCX read the Markdown alike | MIT |
