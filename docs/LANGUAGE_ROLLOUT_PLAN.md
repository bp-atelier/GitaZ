# GitaZ — Multi-Language Rollout Plan & Agent Playbook

> [!IMPORTANT]
> **All 20 new languages have been generated locally, and a strict 2026-12-26 audit found critical errors, cross-script leaks, Latin/IAST leaks, raw shloka leaks, and factual reversals across ALL 20 languages.**
> **Use [TRANSLATION_QA_MASTER_PLAN.md](./TRANSLATION_QA_MASTER_PLAN.md) as the active source of truth** to audit, fix, verify, and track every language chapter-by-chapter before starting Phase 5 or deploying to GitHub Pages (`https://bp-atelier.github.io/GitaZ/`).

This document defines the repeatable, accuracy-first workflow to implement the remaining **21 LTR languages** before moving to **Phase 5 (PWA & Offline)**.

- **Already live (3):** English (`en`), Sanskrit (`sa`), Hindi (`hi`)
- **Removed (RTL out of scope):** Urdu (`ur`), Arabic (`ar`)
- **Remaining to implement (21):**
  - **Wave 1 — Indian Languages (9):** Marathi (`mr`), Bengali (`bn`), Gujarati (`gu`), Punjabi (`pa`), Tamil (`ta`), Telugu (`te`), Kannada (`kn`), Odia (`or`), Malayalam (`ml`)
  - **Wave 2 — High-Reach International (6):** Spanish (`es`), French (`fr`), German (`de`), Brazilian Portuguese (`pt-BR`), Japanese (`ja`), Simplified Chinese (`zh-CN`)
  - **Wave 3 — Remaining International (6):** Korean (`ko`), Russian (`ru`), Italian (`it`), Dutch (`nl`), Polish (`pl`), Turkish (`tr`)

---

## Why a Multi-Role Agent Pipeline?

Translating a single language across **~95 UI strings + 701 sacred verses + 701 insights** with one giant prompt leads to truncation, drift in sacred terminology, subtle typos, and untested UI overflow.

The most accurate and efficient approach is **one source-of-truth playbook (this file)** + **one deterministic automated validator (`scripts/validate-lang.mjs`)** + **4 focused roles per language**:

```text
  [1. Translator]        (batched by chapters + UI strings, anchored to sa/en/hi)
         │
         ▼
  [2. Proofreader]       (independent reviewer — accuracy, tone, typos, glossary)
         │
         ▼
  [3. Builder/Validator] (runs scripts/validate-lang.mjs + wires font & availability)
         │
         ▼
  [4. Visual Tester]     (browser check on localhost: dark/light, overflow, Share card)
```

> **Key efficiency tip:** Run **1–2 languages per turn** end-to-end when validating manually, or **parallelize Wave batches of 2–3 Translator agents** on disjoint files (`public/data/verses-<lang>.json`). Always let the **Builder** integrate `uiStrings.js` and `verses.js` sequentially (since they are shared files) and run `npm run build` once per batch.

---

## The 4 Translation Layers per Language

1. **UI Strings (`src/data/uiStrings.js`)**
   - ~95 short UI labels (`topBar`, `verse`, `dock`, `emptySaved`, `insight`, `chapters`, `languages`, `share`, `about`, `tip`, `privacy`, `credits`).
   - Must match the exact nested key structure of `UI_STRINGS.en`.
   - Keep button labels compact (especially `dock.unpack`, `topBar.*`, `share.*`) to prevent mobile overflow.
   - Never translate brand name **`GitaZ`**, **`UPI ID`**, **`GitHub`**, or **`Buy Me a Coffee`**.

2. **Localized Chapter Titles & Verse Theme Pills (`src/data/localizedMeta.js`)**
   - 18 chapter `title` / `subtitle` pairs (used in `ChaptersSheet`) and 29 unique verse `tag` pills (used in `VerseCard`, `InsightSheet`, `ChaptersSheet`, and `ShareSheet`).
   - Ensures non-English languages never show English chapter titles or English pill labels.

3. **Verse Text (`public/data/verses-<lang>.json`)**
   - Flat JSON map: `{ "1-1": "...", ..., "18-78": "..." }` (**701 entries**, hyphenated IDs matching `src/data/chapters.json`).
   - Anchor translation on **`sa` (original Sanskrit shloka)** + **`en` (Swami Gambirananda)** + **`hi` (Swami Ramsukhdas)** when helpful.
   - Translate in **5 chapter batches** (Ch 1–4, 5–8, 9–12, 13–16, 17–18) and merge into `public/data/verses-<lang>.json` so nothing is ever truncated or rushed.
   - **Data-source priority:** Before translating from scratch, check if a verified public-domain/open-license translation exists for that language. Use it if verified and clean; otherwise generate carefully from `sa` + `en` + `hi`.

4. **Insights / Deeper Meaning & Modern Take (`public/data/insights-<lang>.json`) — REQUIRED**
   - Flat JSON map: `{ "1-1": { "explanation": "...", "genzTake": "..." }, ..., "18-78": { ... } }` (**701 entries**).
   - `transliteration` stays shared inside `insights-en.json` (do not duplicate it).
   - `src/data/verseLoader.js` and `src/components/InsightSheet.jsx` load `insights-<lang>.json` dynamically for **every** non-`en`/non-`sa` language (never falling back to English silently after release).
   - `scripts/validate-lang.mjs <lang>` **fails** if `insights-<lang>.json` is missing any of the 701 verses or contains empty `explanation` entries.

---

## Sacred Terminology Glossary Rules

Keep these core Bhagavad Gita terms consistent across every verse and insight in a given language (never randomly alternate meanings):

| Term | Guidance |
|---|---|
| `Dharma` | Preserve as local sacred equivalent (e.g., धर्म / ధర్మం / தர்மம்) or `Dharma` in Latin scripts; never flatten to just "religion". |
| `Karma` | Preserve concept of action/duty + moral consequence; avoid casual slang. |
| `Atman` / `Self` | Distinguish clearly from ordinary ego (`ahamkara` / mind). |
| `Yoga` | Discipline / union / steadiness of mind — keep consistent with verse context. |
| `Moksha` | Liberation / freedom from bondage. |
| `Gunas` | Sattva, Rajas, Tamas — keep transliterated or standard local Sanskritic terms. |
| `Bhakti` | Devotion (not mere "blind faith"). |
| `GitaZ` | Always keep exact English brand spelling **`GitaZ`**. |
| `Arjuna` / `Krishna` | Use standard traditional spelling for that language/script. |

---

## Font Matrix (Prevent Tofu / Missing Glyphs)

Before marking a language `available: true`, verify its script has a crisp serif/display font loaded (in `index.html` or CSS fallback):

| Script / Language | Recommended Google Font |
|---|---|
| Devanagari (`mr`, `hi`, `sa`) | `Noto Serif Devanagari` *(already loaded)* |
| Bengali (`bn`) | `Noto Serif Bengali` |
| Gujarati (`gu`) | `Noto Serif Gujarati` |
| Gurmukhi / Punjabi (`pa`) | `Noto Serif Gurmukhi` |
| Tamil (`ta`) | `Noto Serif Tamil` |
| Telugu (`te`) | `Noto Serif Telugu` |
| Kannada (`kn`) | `Noto Serif Kannada` |
| Odia (`or`) | `Noto Serif Oriya` |
| Malayalam (`ml`) | `Noto Serif Malayalam` |
| Simplified Chinese (`zh-CN`) | `Noto Serif SC` |
| Japanese (`ja`) | `Noto Serif JP` |
| Korean (`ko`) | `Noto Serif KR` |
| Cyrillic (`ru`) & Extended Latin (`es`, `de`, `fr`, `pt-BR`, `it`, `nl`, `pl`, `tr`) | `Cormorant Garamond` / `Inter` *(check diacritics)* |

> **Tip:** Load new Google Fonts cleanly (or only when that language is selected) so initial `en` boot stays fast.

---

## The 4 Roles (Subagent Delegation Blueprint)

### Role 1: Translator (`<lang> Translator`)
- **Owns:** Drafts `uiStrings` object (`src/data/uiStrings.js`), `localizedMeta` entries (`src/data/localizedMeta.js` — 18 chapter titles/subtitles + 29 verse tags), batched verse JSON (`public/data/verses-<lang>.json`), AND batched insights JSON (`public/data/insights-<lang>.json` — `explanation` + `genzTake`).
- **Inputs:** `src/data/uiStrings.js` (`en` keys), `src/data/chapters.json`, `public/data/verses-en.json`, `public/data/verses-sa.json`, `public/data/verses-hi.json`, `public/data/insights-en.json`, `public/data/insights-hi.json`.
- **Rules:**
  - Preserve exact hyphenated verse IDs (`1-1` → `18-78`, all 701 entries).
  - Match the calm, editorial, slightly poetic tone of GitaZ.
  - Keep sacred terms faithful to the glossary above.
  - Keep UI labels concise (watch out for German, Russian, Tamil, Malayalam length).

### Role 2: Proofreader (`<lang> Proofreader`)
- **Owns:** Independent accuracy & copy review (read-only audit, returns exact patch list).
- **Checks:**
  - Spot-check **minimum 25 key verses** across chapters (especially `1.1`, `2.11`, `2.20`, `2.47`, `2.70`, `3.19`, `3.35`, `4.7`, `4.8`, `6.5`, `6.35`, `9.22`, `11.32`, `12.13`, `15.15`, `18.66`, `18.78`) against `sa` + `en`.
  - Check **100% of `uiStrings`** for typos, awkward literal translations, wrong honorifics, broken placeholders, or inconsistent capitalization.
  - Flag any verse that accidentally stayed in English or mixed scripts.

### Role 3: Builder / Validator (`Language Integrator`)
- **Owns:** Applies approved fixes, adds font support, flips `available: true` in `src/data/verses.js`, updates `src/data/verseLoader.js` supported list if needed, and runs:
  1. `node scripts/validate-lang.mjs <lang>` (must pass with **0 errors**)
  2. `npm run build` (must pass with **0 errors**)

### Role 4: Visual / UI Tester (`Browser QA`)
- **Owns:** Tests the active language live on `http://localhost:5173/`.
- **Checklist:**
  - Top bar controls stay aligned (no clipping or overflow on desktop & narrow mobile width `390px`).
  - Verses render in the proper script font (no tofu boxes `□`, no clipped Devanagari/Indic ascenders/descenders).
  - Verse theme pill above the verse & chapter titles/subtitles in `ChaptersSheet` are localized (not stuck in English).
  - `Unpack` / `InsightSheet` displays **Deeper Meaning** and **Modern Take** in the active language (NOT English).
  - `ChaptersSheet` search/jump (`2.47` and keyword search) works smoothly.
  - `AboutSheet` → `Tip` / `Privacy` / `Credits` sub-views render cleanly with no broken layout.
  - `ShareSheet` Canvas quote card renders in both **9:16** and **1:1** without text overflowing the frame or colliding with the `GitaZ` watermark.
  - Both **dark** and **light** themes look balanced.

---

## Starter Prompt Template (for the Next Chat)

```text
Follow docs/LANGUAGE_ROLLOUT_PLAN.md to implement [LANGUAGE NAME] ([code]).
1. Check if a verified open-source translation exists; otherwise translate in chapter batches anchored on sa + en (+ hi).
2. Run an independent Proofreader subagent to audit uiStrings + key verses for accuracy, tone, typos, and glossary consistency.
3. Integrate approved translations, add the script font if needed, run `node scripts/validate-lang.mjs [code]` and `npm run build`.
4. Visually verify on localhost (dark & light themes, top bar, Chapters search, About/Tip/Privacy/Credits, Share 9:16 & 1:1 cards).
```

---

## Progress Tracker

| Wave | Code | Language | UI Strings | Verses (701) | Insights | Proofread | Validated | Visual QA |
|---|---|---|---|---|---|---|---|---|
| Core | `en` | English | Done | Done | Done | — | — | Done |
| Core | `sa` | Sanskrit | Done | Done | Done | — | Done | Done |
| 1 | `hi` | Hindi | Done | Done | Done | — | — | Done |
| 1 | `mr` | Marathi | Done | Done | Done | Done | Done | Done |
| 1 | `bn` | Bengali | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `gu` | Gujarati | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `pa` | Punjabi | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `ta` | Tamil | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `te` | Telugu | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `kn` | Kannada | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `or` | Odia | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 1 | `ml` | Malayalam | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 2 | `es` | Spanish | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 2 | `fr` | French | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 2 | `de` | German | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 2 | `pt-BR` | Brazilian Portuguese | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 2 | `ja` | Japanese | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 2 | `zh-CN` | Simplified Chinese | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 3 | `ko` | Korean | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 3 | `ru` | Russian | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 3 | `it` | Italian | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 3 | `nl` | Dutch | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 3 | `pl` | Polish | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
| 3 | `tr` | Turkish | Drafted | Drafted (Needs QA) | Drafted (Needs QA) | Pending | FAIL (Gate 1) | Pending |
