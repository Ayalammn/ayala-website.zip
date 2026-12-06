# AGENTS.md
## Scope
Personal student website. Static only. No backend, no trackers, no external packages.
## Files
`*.html` page shells; `translations.js` all text (kk, ru, en, same keys); `script.js` behaviour; `styles.css` styling.
## Conventions
Every visible string uses `data-i18n="key"`. Add a key to all three languages together. Semantic HTML. No private data (phone, address, grades, documents). No invented claims.
## Commands
Open `index.html` locally. Deploy by uploading all files to InfinityFree `htdocs`.
## Acceptance criteria
All pages work in KK/RU/EN on phone and desktop; language switcher on every page; Kazakh letters render; keyboard usable; contact form shows translated errors; https URL has no broken links.
