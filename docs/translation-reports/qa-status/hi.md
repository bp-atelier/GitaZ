# QA Status — Hindi (`hi`)

Glossary: [hi.md](../glossaries/hi.md) (Locked: Yes)
Priority: **#1 — Complete Hindi to 100% error-free before moving to any other language.**

| Ch | Verses | Verses Checked | Insights Checked | Proofread | Issues Fixed | Status |
|---:|---:|---|---|---|---|---|
| 1 | 47 | [x] | [x] | [ ] | 21 V + 38 I (spacing, 5 Bengali `৷`, `1-9` stray tail, `1-29` dup/trunc, `1-44` `वापस`→`वास`, OCR typos) | Fixed (needs proofread) |
| 2 | 72 | [x] | [x] | [ ] | 72 V + 69 I (all postpositions, `-वाले`/`-लोग`, `2-43` dup fix, `2-36` `सामर्थ्य`, `2-65` dup `ही`, OCR/punct typos) | Fixed (needs proofread) |
| 3 | 43 | [x] | [x] | [ ] | 38 V + 33 I (spacing, `3-23` `वर्त्म`, `3-14` `व्याख्या`, OCR/punct typos) | Fixed (needs proofread) |
| 4 | 42 | [x] | [x] | [ ] | 39 V + 32 I (spacing, `4-13` `चातुर्वर्ण्य`, `4-6` `मर्त्य`, `4-18` `नैष्कर्म्य`, OCR/punct typos) | Fixed (needs proofread) |
| 5 | 29 | [x] | [x] | [ ] | 28 V + 25 I (spacing, `5-8`/`5-9` Bengali `৷৷.`, `5-9` dup fix, `5-23` stray line removed, `5-27` `व्याख्या`, OCR typos) | Fixed (needs proofread) |
| 6 | 47 | [x] | [x] | [ ] | 46 V + 37 I (spacing, `6-20` Bengali `৷৷.`, `6-29` `योगी`, `6-40` `होता`, `6-20`/`21`/`22`/`24` `व्याख्या`, OCR typos) | Fixed (needs proofread) |
| 7 | 30 | [x] | [x] | [ ] | 30 V + 25 I (spacing, `7-9` dup fix, `7-15` stray `९`, `7-16` `अर्जुन!`, `7-28` `हो गये`, OCR typos) | Fixed (needs proofread) |
| 8 | 28 | [x] | [x] | [ ] | 26 V + 14 I (spacing, `8-13` & `8-19` dup fixes, `8-1`/`8-3` `व्याख्या`, `8-12` punct space, OCR typos) | Fixed (needs proofread) |
| 9 | 34 | [x] | [x] | [ ] | 31 V + 24 I (spacing, `9-8`/`9-13`/`9-21` dup fixes, `9-12` `प्रकृति`, `9-15` `विराट रूप`, `9-16` `क्रतु`, `9-34` stray `,`) | Fixed (needs proofread) |
| 10 | 42 | [x] | [x] | [ ] | 41 V + 35 I (spacing, `10-5` & `10-13` dup fixes, `10-31` `स्रोतों`, `10-34` `उद्भव`, `10-36` `जुआ`, OCR typos) | Fixed (needs proofread) |
| 11 | 55 | [x] | [x] | [ ] | 53 V + 43 I (spacing, `11-11`/`24`/`27`/`34`/`42`/`53` dup fixes, OCR/punct typos) | Fixed (needs proofread) |
| 12 | 20 | [x] | [x] | [ ] | 17 V + 17 I (spacing, `12-6` `कर्मों को`, `12-7` & `12-14` dup fixes, `12-13`/`12-14` verse split, `12-3`/`12-18` `व्याख्या`) | Fixed (needs proofread) |
| 13 | 35 | [x] | [x] | [ ] | 35 V + 25 I (`13-9` last Bengali `৷৷.` leak cleared, `।।`→`।` normalized, `13-7` dup fix, OCR/punct typos) | Fixed (needs proofread) |
| 14 | 27 | [x] | [x] | [ ] | 27 V + 18 I (spacing, `14-24`/`14-25` split cleaned, OCR/punct typos) | Fixed (needs proofread) |
| 15 | 20 | [x] | [x] | [ ] | 19 V + 19 I (spacing, `15-4` dup fix, OCR/punct typos) | Fixed (needs proofread) |
| 16 | 24 | [x] | [x] | [ ] | 24 V + 18 I (spacing, `16-24` `अतः`, OCR/punct typos) | Fixed (needs proofread) |
| 17 | 28 | [x] | [x] | [ ] | 27 V + 18 I (spacing, `17-6` dup fix, `17-23` `ॐ`, `17-26`/`17-28` `अतः`, OCR/punct typos) | Fixed (needs proofread) |
| 18 | 78 | [x] | [x] | [ ] | 71 V + 53 I (spacing, OCR/punct typos) | Fixed (needs proofread) |

## Final Gate Checklist
- [x] `src/data/uiStrings.js` (`hi`) reviewed (fixed `ज़ोर`, `कोट कार्ड`, `छोटा-सा`; 100% key parity with `en`)
- [x] `src/data/localizedMeta.js` (`hi`) reviewed (18 chapters + 29 tags; fixed `विराट्`)
- [x] Zero joined postposition/word-spacing errors across all 701 verses + 701 insights (`0` `-वाले`/`-वाला`/`-वाली`/`-लोग`/`-लोगों` hits, `0` non-pronoun oblique hits)
- [x] Zero Bengali `৷` (`U+09F7`) or cross-script leaks (including `13-9` + 8 insight entries)
- [x] `node scripts/validate-lang.mjs hi --strict` passes (`[PASS] hi`)
- [x] `npm run build` passes (`dist/` built cleanly in 2.02s)
- [x] Browser visual QA done (dark & light, Ch 1 spacing, Ch 12 split, Ch 13 `13.9` no overflow/leak, InsightSheet, Share 9:16 & 1:1; 0 console/network errors)
