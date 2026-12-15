# tests/

| Command | What it checks |
|---|---|
| `node tests/cover.test.js` | Every handbook's cover passes the cover rules (`C.COV.01`–`04`), and each broken cover in the file is caught by the rule named beside it. |
| `node tests/html.test.js` | Every handbook converts to HTML for the web reader (`lib/Html.js`): one unit per catalog lesson in order, every Markdown heading with a unique id, every table and prompt block, the same text letter for letter, English runs in the right direction, no Markdown left unconverted, no cover or page break. |
| `node tests/contrast.test.js` | The color pairs of `styles/tokens.css` (text 4.5:1; indicators, focus and control outlines 3:1) in both themes, read from the file itself; and no raw color in the other stylesheets (`styles/README.md`). |
