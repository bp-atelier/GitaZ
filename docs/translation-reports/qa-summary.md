# Strict Multi-Language QA Audit Report

Generated: 2026-12-26 by `node scripts/audit-translations.mjs --write-report`

> [!IMPORTANT]
> This automated audit catches **corruption, cross-script contamination, untranslated Latin/English leaks, duplicate verses, and length anomalies** across all **701 verses + 701 insights** per language.
> Passing this script with `0` errors is **Gate 1 only** — it does **not** verify translation meaning, speaker accuracy, tone, or glossary consistency. Every language still requires **Gate 2 (full chapter-by-chapter semantic review)** documented in [TRANSLATION_QA_MASTER_PLAN.md](../TRANSLATION_QA_MASTER_PLAN.md).

## Summary Table (Sorted by Automated Severity)

| Lang | V Crit | I Crit | V Dup | V Script | I Script | V Latin | I Latin | V Rev | I Rev | Gate 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `ml` | 5 | 8 | 0 | 130 | 286 | 29 | 159 | 31 | 2 | FAIL |
| `ta` | 4 | 0 | 0 | 165 | 226 | 81 | 359 | 29 | 3 | FAIL |
| `pa` | 3 | 3 | 0 | 122 | 317 | 4 | 63 | 27 | 1 | FAIL |
| `kn` | 10 | 0 | 0 | 129 | 136 | 13 | 65 | 48 | 2 | FAIL |
| `ko` | 13 | 0 | 0 | 33 | 55 | 151 | 426 | 188 | 330 | FAIL |
| `te` | 11 | 1 | 0 | 75 | 90 | 12 | 128 | 40 | 2 | FAIL |
| `or` | 2 | 3 | 0 | 51 | 175 | 2 | 73 | 33 | 1 | FAIL |
| `de` | 20 | 0 | 0 | 1 | 29 | 0 | 0 | 40 | 16 | FAIL |
| `nl` | 20 | 0 | 0 | 4 | 20 | 0 | 0 | 43 | 26 | FAIL |
| `gu` | 0 | 1 | 0 | 44 | 104 | 12 | 154 | 26 | 2 | FAIL |
| `ru` | 1 | 0 | 0 | 27 | 67 | 87 | 222 | 31 | 3 | FAIL |
| `pl` | 10 | 0 | 0 | 12 | 37 | 0 | 0 | 30 | 27 | FAIL |
| `es` | 10 | 0 | 0 | 3 | 9 | 0 | 0 | 27 | 14 | FAIL |
| `ja` | 0 | 0 | 0 | 3 | 8 | 138 | 320 | 22 | 0 | FAIL |
| `bn` | 0 | 2 | 0 | 16 | 16 | 17 | 104 | 39 | 2 | FAIL |
| `zh-CN` | 0 | 0 | 0 | 0 | 0 | 86 | 156 | 43 | 0 | FAIL |
| `tr` | 0 | 0 | 0 | 3 | 19 | 0 | 0 | 32 | 8 | FAIL |
| `it` | 0 | 0 | 0 | 3 | 18 | 0 | 0 | 24 | 26 | FAIL |
| `pt-BR` | 0 | 0 | 0 | 5 | 11 | 0 | 0 | 25 | 12 | FAIL |
| `fr` | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 33 | 47 | FAIL |

*`PASS*` means 0 automated hard errors (still requires Gate 2 semantic & glossary review; check `V Rev` / `I Rev` hints such as `ko_hanja_or_cjk`, `en_word_leak`, and length ratios).*

## Legend
- **V / I Crit**: Missing ID, empty, non-string, `[object Object]`, `\uFFFD`, `???`, `{{`/`}}`, `undefined`/`NaN`, LLM preambles, `||1-1||` verse markers, identical to English.
- **V Dup**: Verse entries whose exact text duplicates another verse ID in the same language.
- **V / I Script**: Cross-script contamination (CJK outside `zh-CN`/`ja`/`ko`, Kana outside `ja`, Hangul outside `ko`, Cyrillic outside `ru`, Arabic in any, Devanagari outside `hi`/`sa`/`mr`, wrong Indic script, stray `।`/`॥` outside `bn`/`or`/`pa`).
- **V / I Latin**: Non-allowlisted Latin/IAST characters in the 12 non-Latin languages (including single-letter `O`).
- **V / I Rev**: Review hints — Korean CJK/Hanja characters (`ko_hanja_or_cjk`), unambiguous English words in Latin-script languages (`en_word_leak`), and verse/explanation length-ratio outliers.

## Detailed Issue Lists
Per-language JSON files with every flagged verse/insight ID, per-chapter counts (`byChapter`), duplicate groups, and top Latin tokens are saved under `docs/translation-reports/qa-details/<lang>.json`.
