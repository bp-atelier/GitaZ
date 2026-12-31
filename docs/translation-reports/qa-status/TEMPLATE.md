# QA Status — <Language Name> (`<lang>`)

Glossary: `docs/translation-reports/glossaries/<lang>.md` (Locked: No)

| Ch | Verses | Verses Checked | Insights Checked | Proofread | Issues Fixed | Status |
|---:|---:|---|---|---|---|---|
| 1 | 47 | [ ] | [ ] | [ ] | | Pending |
| 2 | 72 | [ ] | [ ] | [ ] | | Pending |
| 3 | 43 | [ ] | [ ] | [ ] | | Pending |
| 4 | 42 | [ ] | [ ] | [ ] | | Pending |
| 5 | 29 | [ ] | [ ] | [ ] | | Pending |
| 6 | 47 | [ ] | [ ] | [ ] | | Pending |
| 7 | 30 | [ ] | [ ] | [ ] | | Pending |
| 8 | 28 | [ ] | [ ] | [ ] | | Pending |
| 9 | 34 | [ ] | [ ] | [ ] | | Pending |
| 10 | 42 | [ ] | [ ] | [ ] | | Pending |
| 11 | 55 | [ ] | [ ] | [ ] | | Pending |
| 12 | 20 | [ ] | [ ] | [ ] | | Pending |
| 13 | 35 | [ ] | [ ] | [ ] | | Pending |
| 14 | 27 | [ ] | [ ] | [ ] | | Pending |
| 15 | 20 | [ ] | [ ] | [ ] | | Pending |
| 16 | 24 | [ ] | [ ] | [ ] | | Pending |
| 17 | 28 | [ ] | [ ] | [ ] | | Pending |
| 18 | 78 | [ ] | [ ] | [ ] | | Pending |

## Final Gate Checklist
- [ ] `src/data/uiStrings.js` reviewed
- [ ] `src/data/localizedMeta.js` reviewed (18 chapters + 29 tags)
- [ ] `node scripts/audit-translations.mjs <lang> --strict --write-report` passes
- [ ] `node scripts/validate-lang.mjs <lang> --strict` passes
- [ ] `npm run build` passes
- [ ] Browser visual QA done (dark & light, Ch 1 + Ch 13 overflow, InsightSheet, Share 9:16 & 1:1)
