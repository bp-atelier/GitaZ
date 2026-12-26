---
name: gita-next-tasks
description: Continue building the GitaZ app (formerly gita-genz) through its finalized phased roadmap: GitaZ inline SVG logo, About/Tip/Buy Me a Coffee/Privacy/Credits/GitHub views, 26-language roadmap with consistent UI translations and RTL readiness, per-language lazy data splitting, Jump/Search inside ChaptersSheet, dual Share (Copy Text + 9:16/1:1 quote card image), and installable PWA with user-selectable offline language downloads. Trigger when the user asks to continue the saved Gita/GitaZ tasks or run the gita-next-tasks workflow.
---

# GitaZ — Next Tasks Continuation Roadmap

> **ACTIVE GATE (read first):** All 20 new translated languages currently **FAIL** quality/accuracy QA (see `docs/TRANSLATION_QA_MASTER_PLAN.md` and `docs/translation-reports/qa-summary.md`). Do **NOT** start Phase 5 (PWA & Offline) or deploy live to GitHub Pages (`https://github.com/bp-atelier/GitaZ` → `https://bp-atelier.github.io/GitaZ/`) until all 20 translated languages pass **Gate 1 (`audit-translations.mjs --strict` + `validate-lang.mjs --strict`), Gate 2 (full chapter-by-chapter semantic & glossary review of all 701 verses + 701 insights), and Gate 3 (proofreader + visual QA)**. Leave `available: true` as-is during development (no "coming soon" badges needed).

Follow this phased plan to evolve the app into **GitaZ** while preserving the warm-dusk editorial minimalist aesthetic, accessibility guarantees, and stutter-free performance.

## Completed Baseline
- **Stack:** React 18 + Vite + Framer Motion + `lucide-react` in `c:\Users\Bishu\.gemini\antigravity\scratch\gita-genz`.
- **Accessibility & Read Aloud:**
  - Pinch-to-zoom enabled in `index.html`.
  - Shared Chromium/Edge-safe speech controller in `src/hooks/useSpeech.js` powering both `VerseCard` (`source: 'verse'`) and `InsightSheet` (`source: 'insight'`).
  - Dynamic `lang`, `aria-live="polite"`, `sr-only` verse announcement, and `onPointerDown={(e) => e.stopPropagation()}` on controls inside draggable surfaces.
- **Resume Progress:** `gita_genz_progress` persisted in `localStorage` with separate `chapterIndex` and `savedIndex` so Saved mode never overwrites chapter progress.
- **Text Size (`A− / A+`):** `gita_genz_font_scale` (`[0.9, 1, 1.15, 1.3]`) persisted in `localStorage`, applied via `--text-scale` on `document.documentElement`, scaling `.verse-text` and `InsightSheet` prose cleanly.
- **About & Tip Sheet (prior Donate view):** `src/components/AboutSheet.jsx` with Arjuna–Krishna backdrop (`public/arjuna-krishna-bg.jpg`), live stats, `My Website` & `Donate` buttons, and UPI QR view (`ABOUT_CONFIG` holds placeholders).

---

## Locked-In Design Decisions (from `/grill-me`)
- **Brand:** Rename **Gita** → **GitaZ**. Custom transparent inline SVG logo in `TopBar` (remove `.brand-dot`), with **Z** slightly crossing over **Gita** and using `var(--accent)` so it shifts mood with each chapter and theme.
- **About sheet structure:** Keep `My Website` and `Send a Tip` buttons on the main About view, plus a subtle footer link row: **Privacy · Credits · GitHub**. `Privacy` and `Credits` open clean sub-views inside the same sheet (with a back arrow like `Tip`). Rename `Donate` → `Tip` / `Send a Tip`. Add a **Buy Me a Coffee** button directly below **Open UPI App** inside the Tip view (URL placeholder in `ABOUT_CONFIG`).
- **Languages (24 LTR total — Urdu & Arabic removed):** Keep **English (`en`)** + **Sanskrit (`sa`)** permanently, plus **10 Indian languages** (Hindi, Punjabi, Bengali, Marathi, Telugu, Tamil, Gujarati, Kannada, Odia, Malayalam) and **12 International languages** (Simplified Chinese, Spanish, German, Japanese, French, Brazilian Portuguese, Korean, Russian, Italian, Dutch, Polish, Turkish). Complete the language rollout using `docs/LANGUAGE_ROLLOUT_PLAN.md` and `scripts/validate-lang.mjs` **before** Phase 5 (PWA & Offline).
- **Performance / Data Splitting:** Split `src/data/gita-complete.json` (~2.8 MB bundle) into per-language JSON files loaded lazily. Boot immediately with UI + active language (default `en`), and prefetch `hi`/`sa` in the background when idle.
- **Search / Jump-to-Verse:** Minimal search/jump input at the top of `ChaptersSheet` supporting verse references (e.g., `2.47`) and keywords in the active language. Keep the main top bar uncluttered.
- **Dual Sharing:** Tapping **Share** opens a compact Share sheet offering **Copy Text** (unchanged plain-text copy/share) and **Share / Save Image** (dynamic-mood quote card rendered via Canvas with serif text and small **GitaZ** watermark), with a quick toggle between **Story (9:16)** and **Post (1:1)**.
- **Installable PWA + Offline:** Add `manifest.json`, **GitaZ** icons, and a service worker that caches the app shell + icons + core assets on install. Inside `LanguageSheet`, give users an explicit toggle to download/remove specific languages for offline reading.
- **Open-Source Repo Readiness:** Placeholders in `ABOUT_CONFIG` are fine in the public repo. Include a GitHub link placeholder in About; add `LICENSE` (MIT) and updated `README.md` when publishing.

---

## Phase 1: Branding, About/Tip/Privacy/Credits/GitHub & UI Translations
- **Logo & Title:**
  - Create `src/components/GitaZLogo.jsx` (inline SVG, transparent background, stylized `Gita` wordmark + overlapping `Z` filled/stroked with `var(--accent)`).
  - Replace `.brand` + `.brand-dot` in `src/components/TopBar.jsx` with `<GitaZLogo />`.
  - Update `<title>` and meta description in `index.html`.
- **UI Translation Map & RTL Hook:**
  - Add `src/data/uiStrings.js` covering `en`, `hi`, `sa` (with fallback to `en` for any missing key) for About, Privacy, Credits, Tip, Share, Search, Offline toggles, and core chrome labels.
  - Set `document.documentElement.dir = isRtl ? 'rtl' : 'ltr'` and `document.documentElement.lang = language` whenever `language` changes.
- **Language List Update:**
  - Update `LANGUAGES` in `src/data/verses.js` with all 26 entries (`core`: `en`, `sa`; `indian`: 11; `international`: 13; `dir: 'rtl'` on `ur` and `ar`).
  - Update `src/components/LanguageSheet.jsx` to group upcoming languages cleanly into **Indian Languages** and **International Languages**.
- **About, Tip, Privacy, Credits & GitHub (`src/components/AboutSheet.jsx`):**
  - Rename `donate` view → `tip` (`Send a Tip`, update `paymentNote` to `Tip for GitaZ`).
  - Add `buyMeACoffeeUrl` and `githubUrl` placeholders to `ABOUT_CONFIG`.
  - Add **Buy Me a Coffee** button directly below **Open UPI App** in the `tip` view.
  - Remove the dataset line from under the Tip button and move it into the new **Credits** sub-view listing all verified sources from `src/data/gita-complete.json` & `src/data/verses.js`:
    - Dataset: Vedic Scriptures Open Dataset (`vedicscriptures.github.io`)
    - English translation: Swami Gambirananda (primary); fallback: Swami Adidevananda / A.C. Bhaktivedanta Swami Prabhupada / Swami Sivananda
    - Hindi translation: Swami Ramsukhdas (Swami Tejomayananda for Ch 13 alignment)
    - English commentary (Deeper Meaning): A.C. Bhaktivedanta Swami Prabhupada (fallback: Swami Sivananda)
    - Hindi commentary (Deeper Meaning): Swami Chinmayananda
  - Add **Privacy** sub-view (localized in `en`, `hi`, `sa`): free, ad-free, no accounts, no analytics/tracking, nothing sold, all preferences/bookmarks/progress stay locally on the device (`localStorage`).
  - Add subtle single-line footer row on the main About view: `Privacy · Credits · GitHub`.

---

## Phase 2: Speed Optimization (Per-Language Lazy Data Splitting)
- Split `src/data/gita-complete.json` into lightweight static metadata (`chapters.json` + chapter moods/counts) and per-language verse/insight files under `public/data/verses-<lang>.json` (e.g. `en`, `hi`, `sa`, `insights-en`, `insights-hi`) — or Vite dynamic imports — via a small repeatable script (`scripts/split-data.mjs`).
- Create a small loader/cache (`src/data/verseLoader.js`) that:
  - Loads the active language first (default `en`) so initial boot is tiny and fast.
  - Uses `requestIdleCallback` (with `setTimeout` fallback) to prefetch `hi` and `sa` in the background without blocking UI.
  - Keeps loaded languages in memory and shows no stutter when switching.
- Verify `npm run build` eliminates (or dramatically shrinks) the `2.8 MB` main bundle chunk warning.

---

## Phase 3: Jump-to-Verse / Search in `ChaptersSheet`
- Add a clean, minimal search/jump input at the top of `src/components/ChaptersSheet.jsx`.
- Support:
  - Direct verse jumps: `2.47`, `2:47`, `2 47`, or chapter number `2`.
  - Keyword search across verse tags, active-language verse text, and transliteration (case-insensitive, debounced lightly if needed).
- Selecting a result jumps straight to that chapter & verse, closes the sheet, and saves progress.

---

## Phase 4: Dual Share Sheet (Copy Text + Quote Card Image)
- Add `src/components/ShareSheet.jsx` and `src/utils/renderQuoteCard.js` (HTML5 Canvas generator, zero heavy runtime dependencies).
- Offer:
  - **Copy Text** (preserves existing plain-text clipboard/native share behavior).
  - **Share / Save Image** with a clean **Story (9:16)** / **Post (1:1)** toggle.
- Render card using the active chapter's live mood gradient/glow, serif verse typography (with Devanagari/RTL support where applicable), `Chapter X · Verse Y`, and a subtle **GitaZ** watermark.
- Use `navigator.share({ files: [file] })` when supported, falling back to PNG download with a toast.

---

## Phase 5: Installable PWA & User-Selectable Offline Languages
- Add `public/manifest.json` + **GitaZ** icons (`192x192`, `512x512`, maskable) and register a service worker (e.g. `public/sw.js` or `vite-plugin-pwa`).
- Auto-cache app shell + icons + core metadata on install.
- Add an **Offline** toggle inside `src/components/LanguageSheet.jsx` for each available language so users explicitly choose which language packs to download/cache (and can remove them to free space). Show subtle cached/downloading state.
- Prepare open-source repo polish (`LICENSE` MIT, clean `README.md` with setup + credits + privacy summary).

---

## Verification Checklist (per phase)
1. Run `npm run build` with zero errors (and verify chunk sizes shrink after Phase 2).
2. Test dark dusk & warm parchment light themes, checking that the `GitaZ` logo accent shifts with chapters.
3. Verify switching between `en`, `hi`, and `sa` translates `About`, `Privacy`, `Credits`, and `Tip` views cleanly.
4. Verify `ChaptersSheet` search jumps directly to `2.47` and filters keywords smoothly.
5. Verify both **Copy Text** and **Share / Save Image** (`9:16` and `1:1`) work cleanly and show the **GitaZ** watermark.
6. Verify PWA installability and offline reading with a user-selected cached language pack.
