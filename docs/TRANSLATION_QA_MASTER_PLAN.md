# GitaZ — Translation QA Master Plan & Future-Agent Playbook

> **Read this file FIRST in every new chat.** This document is the single source of truth for auditing, fixing, verifying, and tracking all 20 translated languages in **GitaZ** before launching Phase 5 (PWA & Offline) on GitHub Pages.

- **Repository:** `https://github.com/bp-atelier/GitaZ`
- **Owner Website:** `https://bp-atelier.github.io`
- **Planned Live PWA URL:** `https://bp-atelier.github.io/GitaZ/` (after **all 24 languages** pass QA and Phase 5 is built)
- **Baseline Snapshot Date:** `2026-12-26`
- **Total Corpus per Language:** `701` verses (`public/data/verses-<lang>.json`) + `701` insights (`public/data/insights-<lang>.json`: `explanation` + `genzTake`) + `UI_STRINGS.<lang>` (`src/data/uiStrings.js`) + `LOCALIZED_META.<lang>` (`src/data/localizedMeta.js`: 18 chapter titles/subtitles + 29 verse tags).

---

## 1. Mission, Constraints & Locked User Decisions

1. **Content accuracy matters more than speed.** Resolve issues **slowly, systematically, and honestly** — never rush a global patch or claim a language is fixed without reading the real text.
2. **Keep languages enabled during development.** Because the PWA is **not live yet**, the user explicitly decided **NOT** to disable broken languages or show "coming soon" badges. Leave `available: true` as-is in `src/data/verses.js` while fixing them.
3. **Leave the local model workflow.** Do **not** ask the user to re-run `scripts/translate-local.mjs` or use local Unsloth models. Fix and verify translations directly here in code/data.
4. **Do NOT commit `translateLocal.txt`.** It contains a local API key and is now listed in `.gitignore`.
5. **Do NOT start Phase 5 / GitHub Pages live deployment** until all 20 translated languages have cleared **Gate 1, Gate 2, and Gate 3** below.
6. **Commit a clean git checkpoint** after each completed language (or verified chapter batch) so context-window resets never lose progress.

---

## 2. Post-Mortem: What Went Wrong (2026-12-26)

### Why the previous pass failed
1. **`scripts/clean-latin-terms.mjs` was only a ~100-word dictionary find-and-replace.** It replaced words like `krishna`, `arjuna`, `dharma`, `the`, and `of` without reading full sentences. It could not catch unlisted names (`Dhṛṣṭaketu`, `Cekitāna`, `Dhrishtadyumna`, `Abhimanyu`, `Vikarṇa`, `dhanañjaya`), single-letter `O ` prefixes (`O导师`, `O婆罗门`), typos (`Kaṇṇa`), doubled characters (`木柱王王`), cross-script bleeding, wrong speakers, or wrong verses.
2. **The old `scripts/validate-lang.mjs` produced false-green `[PASS]` results** because it only checked whether a verse contained *at least one* character from the target script. Literal `"[object Object]"` verses, raw Sanskrit shlokas, mixed CJK/Japanese/Cyrillic/Arabic text, and swapped verses all passed.
3. **The local back-translation reports (`docs/translation-reports/*-backtranslate.md`) were blind to 97% of the corpus.** They checked only **20 of 701 verses** and **0 of 701 insights** — and even inside `zh-CN-backtranslate.md`, glaring errors sat unfixed (`2-70` raw IAST shloka preamble, `4-8` English `establishment`, `6-35` `Kunti` mistranslated as `乔答底`, `18-78` `wherever ... wherever`).
4. **Systematic insight-source divergence.** Many local-model `insights-<lang>.json` `explanation` entries are shorter editorial summaries rather than literal translations of `insights-en.json`'s A.C. Bhaktivedanta Swami Prabhupada commentary (e.g., `zh-CN` `1-1` summarizes blind King Dhritarashtra asking Sanjaya instead of discussing `Gītā-māhātmya`). That divergence is only safe if each explanation is **factually faithful to the verse** — which failed badly in places like `zh-CN` `1-8`, `1-9`, and `1-10`.

### Verified defects uncovered in the 2026-12-26 audit
- **Corrupted literal `"[object Object]"` verses:** `de` (**20** verses, e.g., `2-4`, `2-5`, `2-6`), `nl` (**20** verses, e.g., `9-23`, `9-24`, `9-25`).
- **Raw Sanskrit shloka batch leaks (`||...||` / `|` verse markers):** `es` (**10** verses, e.g., `15-20`, `16-1`, `16-2`), `pl` (**10** verses, e.g., `11-37`–`11-39`), `ko` (**13** verses, e.g., `4-39`–`4-41`), `te` (**11** verses, e.g., `7-21`–`7-23` in Telugu script), `kn` (**10** verses, e.g., `8-1`–`8-3` in Kannada script).
- **Wrong verse content entirely:** `ru` `1-12` is **not** Bhishma blowing his conch (`en 1-12`) — it is a Chapter 11 verse (Arjuna asking to see Krishna's universal form), with Chinese `合适ным` inside the Russian text.
- **Unicode replacement characters (`\uFFFD`):** present in `ml` (e.g., `2-72`, `4-28`, `4-42`), `ta` (e.g., `1-25` `பீ்மர்`, `10-32`, `10-38`), `pa` (e.g., `3-10`, `4-4`, `7-9`), and others.
- **Massive cross-script contamination across all 20 languages:**
  - `pa`: `297` Bengali, `118` Tamil, `77` Kannada, `54` Odia, `41` Gujarati, `27` Arabic/Shahmukhi, `23` Malayalam, `8` Telugu, `4` CJK, `1` Cyrillic.
  - `ta`: `237` Bengali, `72` Telugu, `35` Malayalam, `35` CJK, `29` Kannada, `20` stray danda, `12` Cyrillic, `8` Arabic, `9` Gujarati, `5` Gurmukhi, `3` Odia, `2` kana, `2` Hangul.
  - `ml`: `202` Bengali, `170` Tamil, `44` CJK, `27` Kannada, `27` Telugu, `12` Cyrillic, `11` misc, `7` Gujarati, `4` kana, `4` stray danda.
  - `kn`: `85` Tamil, `67` Bengali, `59` stray danda, `57` Telugu, `19` Malayalam, `6` CJK, `6` Odia, `5` Gujarati, `5` Cyrillic, `4` Gurmukhi, `1` Arabic.
  - `te`: `56` Bengali, `44` Tamil, `30` stray danda, `14` Malayalam, `12` Kannada, `11` CJK, `8` Odia, `2` Arabic, `2` Hangul, `1` Gujarati, `1` Cyrillic.
  - `ko`: `188` V / `330` I review hits (largely CJK/Hanja — check whether genuine Hanja or wrong Kanji), plus hard errors: `60` Japanese kana (`2-35` `あなたが`, `2-38` `そう함으로써`, `2-43` `道を`, `1-9` insight `전사たち임을`), `25` Cyrillic, `5` Bengali, `2` Arabic, `1` Kannada, plus `Dhharma` typo.
  - `ru`: `27` V / `67` I script hits (CJK leaks like `1-12` `合适ным`, `1-24` `日被`, `1-31` `自有`).
  - European/Latin scripts also have CJK/Cyrillic leaks: `pl` (`32` CJK, `17` Cyrillic), `de` (`30` CJK), `nl` (`24` CJK, e.g., `8-10` `正确elijk`), `tr` (`13` CJK, etc.), `it` (`19` CJK, etc.), `pt-BR`, `es` (`10` CJK, `2` Cyrillic), `fr` (`6` CJK).
- **Verified factual, speaker & consistency bugs in `zh-CN` Ch. 1 (proof that clean script ≠ accurate translation):**
  - `1-3`, `1-7`: stray `O ` (`O导师`, `O婆罗门`).
  - `1-5`: `Dhṛṣṭaketu`, `Cekitāna`, `Kāśī`, `Purujiṣ`, `Kuṇṭibhoja`, `Śaibya` left in Latin/IAST.
  - `1-6`: `Yudhāmanyu`, `Uttamaujas`, `Subhadra`, `Abhimanyu`, `Draupadī` left in Latin/IAST.
  - `1-8`: `Kaṇṇa` (misspelled `Karna`), `Kṛpa`, `Aśvatthāma`, `Vikarṇa`, `Saumadatti`, `Jayadratha`; insight wrongly equates Vikarna with Duryodhana (`杜尤塔纳之兄难敌（维卡纳）`).
  - `1-9` insight: says **Arjuna** lists the enemy warriors dying for Duryodhana — completely backwards! **Duryodhana** is speaking about his own army (`chapters.json` speaker + `en 1-9`).
  - `1-10` insight: says Pandavas are protected by **Arjuna** — wrong! It is **Bhima**.
  - `1-15`: `dhanañjaya` left lowercase; `Vrkodara` (wolf-bellied) mistranslated as `武军之子`; `般遮耶` omits `海螺` (conch).
  - `1-18`: `Abhimanyu` left in Latin; `木柱王王` (duplicated `王`); `般度五子之子们` instead of sons of Draupadi (`黑公主的儿子们`).
  - `1-1` insight: `《Bhagavad Gita》` left in Latin; `1-3` insight: `Dhrishtadyumna` left in Latin twice.
  - Character naming drift inside a single chapter: Duryodhana appears as **3 names** (`难敌`, `杜尤塔纳`, `杜尤丹纳`); Sanjaya appears as literal **`生者`** in `1-1`–`1-4` and `桑贾亚` in `1-47`; Krishna appears as `奎师那`, `克里希纳`, `黑天`; Kunti appears as `贡蒂` and `乔答底` (`6-35`).

### Forbidden shortcuts (NEVER do these)
- **Never** re-run `scripts/clean-latin-terms.mjs`, `scripts/clean-indic-script.mjs`, or `scripts/clean-remaining-deva.mjs` (deprecated one-offs).
- **Never** delete English words like `the` or `of` by blind regex (`""` replacement breaks phrasing and spacing).
- **Never** convert foreign Indic characters blindly by Unicode block offset (that is how broken vowel signs / `\uFFFD` / unnatural spellings slip in).
- **Never** treat `PASS` on Gate 1 (`audit-translations.mjs` / `validate-lang.mjs`) as "translation is accurate."
- **Never** mark a chapter `Verified` without reading every single verse **and** every single insight (`explanation` + `genzTake`) in that chapter against `verses-en.json`, `verses-sa.json` (+ `verses-hi.json`), and `insights-en.json`.
- **Never** sample only 20 verses to declare a 701-verse language complete.

---

## 3. Baseline Strict Audit Snapshot (2026-12-26)

Generated by `node scripts/audit-translations.mjs --write-report`.
Full report: [qa-summary.md](file:///c:/Users/Bishu/.gemini/antigravity/scratch/gita-genz/docs/translation-reports/qa-summary.md)
Per-language exact IDs, `byChapter` counts, duplicate groups, and top Latin tokens: `docs/translation-reports/qa-details/<lang>.json`.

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

*(Note: `en`, `sa`, and `mr` pass `validate-lang.mjs --strict`; `hi` has a minor `U+09F7` (`৷`) typography quirk resembling danda in `13-9` and 8 `insights-hi.json` entries — clean that up later as well.)*

---

## 4. The 3 Quality Gates (Definition of "100% Done" per Language)

A language is only marked **`VERIFIED`** when **all three gates** pass:

### Gate 1 — Strict Automated Audit (Zero Hard Failures)
```bash
node scripts/audit-translations.mjs <lang> --strict --write-report
node scripts/validate-lang.mjs <lang> --strict
```
Requires:
- `0` critical errors (missing, empty, non-string, `[object Object]`, `\uFFFD`, `???`, `{{`/`}}`, `undefined`/`NaN`, LLM preambles, `||1-1||` verse markers, identical to EN)
- `0` duplicate verse texts
- `0` cross-script contamination errors (Devanagari outside `hi`/`sa`/`mr`, wrong Indic script, stray `।`/`॥` outside `bn`/`or`/`pa`, CJK outside `zh-CN`/`ja`/`ko`, Kana outside `ja`, Hangul outside `ko`, Cyrillic outside `ru`, Arabic anywhere)
- `0` Latin/IAST leaks in the 12 non-Latin languages (except allowlisted brand/acronyms such as `GitaZ`, `UPI`, `OK`, `AI`, `DNA`, etc.)
- Every `review` flag (`ko_hanja_or_cjk`, `en_word_leak`, `length_too_short`/`length_too_long`) explicitly inspected and either fixed or justified.

### Gate 2 — Full Chapter-by-Chapter Semantic, Glossary & Copy Review (All 701 + 701)
- Canonical **character & sacred-term glossary** locked for `<lang>` in `docs/translation-reports/glossaries/<lang>.md`.
- Every chapter **1 through 18** reviewed side-by-side against:
  - `public/data/verses-en.json` (Swami Gambirananda)
  - `public/data/verses-sa.json` (original Sanskrit shloka — authoritative for ambiguous nouns/speakers)
  - `public/data/verses-hi.json` (Swami Ramsukhdas — especially helpful for Indian languages)
  - `public/data/insights-en.json` (for `explanation` factual grounding & `genzTake` meaning/tone)
  - `src/data/chapters.json` (`verseIndex[i].speaker` — authoritative speaker check!)
- **Checks for every verse:**
  1. Right speaker & right verse ID (no swapped verses like `ru 1-12`!).
  2. Faithful meaning (no dropped clauses, no invented meaning, no inverted negations).
  3. Consistent character names & sacred terms from `<lang>` glossary.
  4. Natural, calm, slightly poetic editorial register in `<lang>` (no awkward word-for-word machine syntax, no duplicated words/characters like `木柱王王`, no leftover vocative `O`).
- **Checks for every insight (`explanation` + `genzTake`):**
  1. Zero speaker/character reversals (e.g., `zh-CN` `1-9` Arjuna vs Duryodhana, `1-10` Arjuna vs Bhima, `1-8` Vikarna vs Duryodhana).
  2. Accurately explains *that exact verse* without hallucinated claims or sectarian distortion.
  3. `genzTake` conveys the core takeaway of `insights-en.json`'s `genzTake` in natural, grounded, non-cringe modern `<lang>`.
  4. Note on `explanation` style: keep it faithful, clear, calm, and consistent across chapters — rewrite any explanation that contradicts or drifts away from the verse / `insights-en.json`.
- **Checks for UI & Metadata:**
  1. 100% of `UI_STRINGS.<lang>` in `src/data/uiStrings.js` (typos, tone, conciseness, untranslated brand names `GitaZ` / `UPI ID` / `GitHub` / `Buy Me a Coffee` kept intact).
  2. All 18 chapter titles/subtitles and 29 verse theme tags in `src/data/localizedMeta.js`.

### Gate 3 — Independent Proofreader + Browser Visual QA
- Run a separate **read-only Proofreader subagent** (fresh context) over the finished chapters / glossary / UI strings to catch blind spots, typos, subtle meaning drift, or residual inconsistencies.
- Run `npm run build` (must succeed with 0 errors).
- Visual check on `http://127.0.0.1:4173/` (dark & light themes, mobile ~390px + desktop):
  - Script font renders cleanly (no tofu `□`, no clipped Indic matras/descenders).
  - `ChaptersSheet` Ch. 13 and search/jump (`2.47` and keyword search) truncate cleanly with `...`.
  - `InsightSheet` shows localized Deeper Meaning & Modern Take.
  - `AboutSheet` → `Tip` / `Privacy` / `Credits` views look clean.
  - `ShareSheet` `9:16` & `1:1` cards render cleanly with `GitaZ` watermark.

---

## 5. Repeatable Step-by-Step Fix Workflow (Per Language)

Work in **small, verified batches (1–2 chapters per turn, ~40–75 verses + insights per turn)** so context stays sharp and zero verses get skipped.

### Step 0: Lock the Glossary
Create `docs/translation-reports/glossaries/<lang>.md` defining **one canonical spelling** for:
- **Main speakers & characters:** `Krishna`, `Arjuna`, `Partha`, `Kaunteya`, `Gudakesha`, `Bharata`, `Dhritarashtra`, `Sanjaya`, `Duryodhana`, `Pandu`, `Pandavas`, `Kuru`, `Kurus`, `Kurukshetra`, `Bhima` (`Vrikodara`), `Bhishma`, `Drona`, `Drupada`, `Dhrishtadyumna`, `Draupadi`, `Karna`, `Kunti` (`Pritha`), `Yudhishthira`, `Nakula`, `Sahadeva`, `Abhimanyu`, `Subhadra`, `Virata`, `Satyaki` (`Yuyudhana`), `Shikhandi`, `Ashwatthama`, `Kripa`, `Vikarna`, `Jayadratha`, `Kashi`, `Dhrishtaketu`, `Cekitana`, `Purujit`, `Kuntibhoja`, `Shaibya`, `Yudhamanyu`, `Uttamaujas`, `Saumadatti` (`Bhurishrava`), `Shalya`, `Kritavarma`, `Govinda`, `Keshava`, `Madhava`, `Janardana`, `Hrishikesha`, `Vishnu`, `Brahma`, `Shiva`, `Indra`, `Hanuman`.
- **Sacred philosophical terms:** `Dharma`, `Adharma`, `Karma`, `Akarma`, `Vikarma`, `Atman`, `Brahman`, `Paramatman`, `Moksha`, `Yoga`, `Yogi`, `Bhakti`, `Jnana`, `Vijnana`, `Sankhya`, `Vedanta`, `Vedas`, `Gunas`, `Sattva`, `Rajas`, `Tamas`, `Prakriti`, `Purusha`, `Yajna`, `Samadhi`, `Maya`, `Buddhi`, `Manas`, `Indriyas`, `Ahamkara`, `Shanti`, `Shraddha`, `Tyaga`, `Sannyasa`, `Bhagavan`, `Ishvara`, `Kshatriya`, `Brahmana`, `Vaishya`, `Shudra`, `Bhagavad Gita`.
- **Tone & formatting rules** (e.g., quotation marks, danda/period convention, vocative phrasing without `O `, honorific register for Krishna vs. Arjuna vs. Duryodhana).

### Step 1: Read `qa-details/<lang>.json`
Inspect `criticalIds`, `scriptIds`, `latinIds`, `duplicateGroups`, and `byChapter` counts first so you know every corrupted/mixed-script verse ID before touching data.

### Step 2: Fix & Review Chapter-by-Chapter (`Ch 1 → Ch 18`)
For each chapter batch (e.g., Ch 1 = 47 verses, Ch 2 = 72 verses, or split large chapters like Ch 2/18 into two halves `1–36` & `37–72`):
1. Print the batch side-by-side (`id`, `speaker`, `en`, `sa`, current target `verse`, current target `explanation`, current target `genzTake`, `en genzTake`).
2. **Read every single entry.** Rewrite any entry that has corruption, mixed script, Latin leak, glossary drift, awkward phrasing, or factual/speaker error directly in full natural `<lang>` (never partial word-replacement!).
3. Write updated `public/data/verses-<lang>.json` and `public/data/insights-<lang>.json` cleanly via a small Node JSON patch script (preserving UTF-8, 2-space indent, sorted keys matching `chapters.json`).
4. Mark that chapter checked in `docs/translation-reports/qa-status/<lang>.md` (copy template in Section 7) and save brief notes of what was fixed.

### Step 3: Review `uiStrings.js` & `localizedMeta.js`
Audit every key for `<lang>` against `en` and the locked glossary.

### Step 4: Run Independent Proofreader Pass
Launch a read-only `research` subagent (or fresh verification pass) with `<lang>` glossary + finished chapters to spot-check accuracy, speaker integrity, grammar, and consistency. Apply any valid fixes.

### Step 5: Verify Gates 1 & 3
```bash
node scripts/audit-translations.mjs <lang> --strict --write-report
node scripts/validate-lang.mjs <lang> --strict
npm run build
```
Then visually check in the browser on `http://127.0.0.1:4173/`.

### Step 6: Update Tracker & Git Commit
Update Section 6 below and commit with a clear message, e.g.:
`qa(zh-CN): verify and fix Ch 1-2 verses and insights` (or `qa(zh-CN): complete Gate 1-3 verification`).

---

## 6. Recommended Priority Order & Master Progress Tracker

### Suggested Execution Order
1. **Batch A — Emergency corruption & user-spotted reference first:**
   - `zh-CN` (user actively inspecting Ch 1; 0 crit / 0 script, 86 V / 156 I Latin + known Ch 1 factual errors `1-8`, `1-9`, `1-10`)
   - `de` (20 `[object Object]` verses + 30 script hits)
   - `nl` (20 `[object Object]` verses + 24 script hits)
   - `ru` (`1-12` Ch 11 verse swap + 94 script hits + 87 V / 222 I Latin)
2. **Batch B — Raw Sanskrit shloka leaks & high-reach international:**
   - `es` (10 raw shloka leaks + 12 script hits)
   - `pl` (10 raw shloka leaks + 49 script hits)
   - `ko` (13 raw shloka leaks + 88 hard script hits + Japanese kana + 151 V / 426 I Latin + 188/330 CJK review)
   - `ja` (11 script hits + 138 V / 320 I Latin)
   - `fr`, `pt-BR`, `it`, `tr` (low script counts, full Gate 2 semantic & English-leak check)
3. **Batch C — Indic languages (heavy cross-script bleeding & `\uFFFD`):**
   - `ml`, `ta`, `pa`, `kn`, `te`, `or`, `gu`, `bn`

*(Note: You can also do a quick "Emergency Triage" pass on `de`/`nl` `[object Object]`, `ru 1-12`, and `es`/`pl`/`ko`/`te`/`kn` raw shloka leaks first, OR fix them naturally as each language's full QA runs — either way, never mark a language `VERIFIED` until all 18 chapters pass.)*

### Master Tracker (All 24 Languages)

| # | Code | Language | Group | Gate 1 (Auto) | Glossary | Ch 1–18 Reviewed | UI/Meta | Proofread | Visual QA | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| — | `en` | English | Core | Baseline | — | Source | Source | — | Done | LIVE BASELINE |
| — | `sa` | Sanskrit | Core | Baseline | — | Source | Done | — | Done | LIVE BASELINE |
| — | `hi` | Hindi | Indian | Baseline | — | Source | Done | — | Done | LIVE BASELINE |
| — | `mr` | Marathi | Indian | Baseline | — | Prior done | Done | Done | Done | LIVE BASELINE |
| 1 | `zh-CN` | Simplified Chinese | Intl | FAIL (86/156 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 2 | `de` | German | Intl | FAIL (20 Crit, 30 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 3 | `nl` | Dutch | Intl | FAIL (20 Crit, 24 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 4 | `ru` | Russian | Intl | FAIL (1 Crit, 94 Script, 87/222 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 5 | `es` | Spanish | Intl | FAIL (10 Crit, 12 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 6 | `pl` | Polish | Intl | FAIL (10 Crit, 49 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 7 | `ko` | Korean | Intl | FAIL (13 Crit, 88 Script, 151/426 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 8 | `ja` | Japanese | Intl | FAIL (11 Script, 138/320 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 9 | `fr` | French | Intl | FAIL (6 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 10 | `pt-BR` | Brazilian Portuguese | Intl | FAIL (16 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 11 | `it` | Italian | Intl | FAIL (21 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 12 | `tr` | Turkish | Intl | FAIL (22 Script) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 13 | `bn` | Bengali | Indian | FAIL (2 Crit, 32 Script, 17/104 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 14 | `gu` | Gujarati | Indian | FAIL (1 Crit, 148 Script, 12/154 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 15 | `or` | Odia | Indian | FAIL (5 Crit, 226 Script, 2/73 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 16 | `te` | Telugu | Indian | FAIL (12 Crit, 165 Script, 12/128 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 17 | `kn` | Kannada | Indian | FAIL (10 Crit, 265 Script, 13/65 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 18 | `pa` | Punjabi | Indian | FAIL (6 Crit, 439 Script, 4/63 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 19 | `ta` | Tamil | Indian | FAIL (4 Crit, 391 Script, 81/359 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |
| 20 | `ml` | Malayalam | Indian | FAIL (13 Crit, 416 Script, 29/159 Latin) | Pending | 0/18 | Pending | Pending | Pending | NEEDS QA |

---

## 7. Per-Language Chapter Checklist Template

When starting a language `<lang>`, create `docs/translation-reports/qa-status/<lang>.md`:

```markdown
# QA Status — <Language Name> (`<lang>`)
Glossary: `docs/translation-reports/glossaries/<lang>.md` (Locked: Yes/No)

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

- [ ] `uiStrings.js` reviewed
- [ ] `localizedMeta.js` reviewed (18 chapters + 29 tags)
- [ ] `node scripts/audit-translations.mjs <lang> --strict --write-report` passes
- [ ] `node scripts/validate-lang.mjs <lang> --strict` passes
- [ ] `npm run build` passes
- [ ] Browser visual QA done (dark & light, Ch 1 + Ch 13 overflow, InsightSheet, Share 9:16 & 1:1)
```

---

## 8. Scripts Inventory (Active vs. Deprecated)

| Script | Status | Purpose / Warning |
|---|---|---|
| `scripts/audit-translations.mjs` | **ACTIVE** | Strict Gate 1 audit over all 701 verses + 701 insights. Writes `qa-summary.md` & `qa-details/<lang>.json`. |
| `scripts/validate-lang.mjs` | **ACTIVE** | Upgraded validator checking JSON/UI/meta parity + critical corruption + cross-script errors (`--strict` fails on Latin leaks too). |
| `scripts/split-data.mjs` | **ACTIVE** | Splits core `gita-complete.json` into per-language baseline files (do not overwrite translated files). |
| `scripts/clean-latin-terms.mjs` | **DEPRECATED** | Blind 100-word find-replace; deletes `the`/`of`. **Do NOT re-run.** Kept only for git history. |
| `scripts/clean-indic-script.mjs` | **DEPRECATED** | Blind Unicode offset converter. **Do NOT re-run.** Kept only for git history. |
| `scripts/clean-remaining-deva.mjs` | **DEPRECATED** | Partial Devanagari patcher. **Do NOT re-run.** Kept only for git history. |
| `scripts/translate-local.mjs` | **DEPRECATED** | Old local Unsloth Qwen workflow (user explicitly moved away from it). |
| `docs/translation-reports/*-backtranslate.md` | **HISTORICAL** | Only sampled 20/701 verses and 0/701 insights. Do NOT trust as QA proof. |

---

## 9. Copy-Paste Starter Prompt for Future Chats

```text
Read docs/TRANSLATION_QA_MASTER_PLAN.md first and continue QA for <LANG> (e.g. zh-CN), starting from the next unfinished chapter in docs/translation-reports/qa-status/<LANG>.md (or create the glossary and status file if starting fresh).
Work strictly in 1–2 chapter batches per turn: read every verse and insight against verses-en.json, verses-sa.json (+ verses-hi.json when helpful), insights-en.json, and chapters.json speaker field. Do NOT use blind regex word replacement.
After finishing a batch, update the JSON files, re-run `node scripts/audit-translations.mjs <LANG> --write-report`, update the chapter checklist, and remind me when to commit a checkpoint.
```

*(Tip: users can invoke `/goal` in chat if they want an extra-thorough uninterrupted multi-chapter run, and `/compact` when context grows long.)*

---

## 10. Locked-In App & UI Baseline (Preserve These Fixes)

- **Language panel (`src/components/LanguageSheet.jsx`):** `COMING SOON` removed; grouped into `INDIAN LANGUAGES` (`English`, `Sanskrit`, `hi`–`ml`) and `INTERNATIONAL LANGUAGES` (`English`, `zh-CN`–`tr`); `English` intentionally duplicated in both sections with synchronized selection/deselection.
- **Chapters panel (`src/styles/index.css`):** long chapter titles/subtitles (e.g., Malayalam Ch. 13) truncate cleanly with `...` (`min-width: 0; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap`) with `flex-shrink: 0` on numbers/counts/checkmarks.
- **`src/components/AboutSheet.jsx`:** `websiteUrl` = `https://bp-atelier.github.io`, `githubUrl` = `https://github.com/bp-atelier/GitaZ` (still update `buyMeACoffeeUrl`, `payeeName`, `upiId`, and `public/upi-qr.png` before launch).
- **Local preview command:** `npx vite preview --host 127.0.0.1 --port 4173 --strictPort` (after `npm run build`).

---

## 11. Deferred Phase 5 & GitHub Pages Launch Checklist

**Only begin after all 20 translated languages show `VERIFIED` in Section 6:**
1. Set `base: '/GitaZ/'` in `vite.config.js` (or relative base) and audit every `/data/...`, `/arjuna-krishna-bg.jpg`, `/upi-qr.png`, manifest, and service worker path so they resolve cleanly under `https://bp-atelier.github.io/GitaZ/`.
2. Lazy-split `src/data/uiStrings.js` and `src/data/localizedMeta.js` to drop the main JS bundle below Vite's `500 kB` warning.
3. Add `public/manifest.json`, GitaZ icons (`192x192`, `512x512`, maskable), and a service worker caching app shell + icons + core metadata.
4. Add explicit offline download/remove toggles per language inside `src/components/LanguageSheet.jsx`.
5. Add `LICENSE` (MIT) and updated `README.md` with setup, credits, and privacy summary.
6. Set up GitHub Actions workflow to build (`npm run build`) and deploy `dist/` to GitHub Pages (`https://bp-atelier.github.io/GitaZ/`).
7. Run final full-suite check: `node scripts/audit-translations.mjs --strict`, `node scripts/validate-lang.mjs --all --strict`, `npm run build`, and live mobile/desktop PWA install + offline test.
