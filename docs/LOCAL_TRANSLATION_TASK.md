# GitaZ — Foolproof Local Translation Playbook (Qwen4 35B A3B / Unsloth)

This replaces the local model's chat-based plan with a **resumable, zero-token-waste, automated pipeline** tailored for your PC (**i5-12600K · RTX 3070 Ti 8 GB · 32 GB RAM**).

---

## What Your Local Model Missed (Oversights Caught)

| Oversight in Local Model's Plan | How This Plan Fixes It |
|---|---|
| Only planned to translate **verses** — forgot `insights-<lang>.json` (`explanation` + `genzTake`), `uiStrings.js`, and `localizedMeta.js`. | All 4 layers are mandatory. Without them, Deeper Meaning, Modern Take, chapter titles, and theme pills fall back to English. |
| Planned to chat batch-by-batch inside context ("I'll process a small piece..."). | **Don't use chat memory at all.** `scripts/translate-local.mjs` calls your local server statelessly — every batch starts with a fresh tiny prompt (no 32K KV-cache bloat, zero drift, instant crash recovery). |
| Didn't know GitaZ uses **hyphenated IDs (`"1-1"`, `"18-78"`)** and already has `scripts/validate-lang.mjs`. | The script reads `src/data/chapters.json` directly and writes exact canonical JSON files ready for `node scripts/validate-lang.mjs <lang>`. |
| Batch size of 10–20 verses with prose insights risks output truncation. | Uses **10 verses/batch** for verse text and **4 entries/batch** for insights (`explanation` + `genzTake`). |
| No verification for languages **you can't read**. | Includes `--backtranslate` to translate **20 landmark verses back to English** into `docs/translation-reports/<lang>-backtranslate.md` so you can spot drift immediately. |
| Didn't disable thinking mode / enforce temperature. | Script disables Qwen thinking mode by default (`enable_thinking: false` + `/no_think`) and uses `temperature: 0.15` for fast, deterministic JSON. |
| **32K context on 8 GB VRAM + 32 GB RAM:** Unquantized 32K KV cache + a ~20 GB MoE model can push Windows into RAM paging/swap! | Keep **KV cache quantized (`Q8_0` or `Q4_0`)** and set server context to **`16384`** (or `32768` only with `Q8_0` KV cache). Our script only needs ~4K–6K per call! |

---

## Step-by-Step Task (Repeat per Language)

### Step 0 — One-Time Server Setup
Start **Qwen4 35B A3B UD Q4_K_XL** in **Unsloth** (or `llama.cpp` / Ollama) as an **OpenAI-compatible local server**.
- Recommended settings:
  - **Context window:** `16384` (safe & fast) or `32768` with **KV cache `Q8_0`**
  - **Temperature:** `0.15` (script also sets this per request)
  - Note your server URL (usually `http://127.0.0.1:8000/v1` for Unsloth, `http://127.0.0.1:8080/v1` for `llama.cpp`, or `http://127.0.0.1:11434/v1` for Ollama) and exact model name.

### Step 1 — 2-Minute Smoke Test (Before Running All 701 Verses!)
Pick your first language (start with **Bengali `bn`** or **Punjabi `pa`**) and translate just **Chapter 2, 10 verses** to verify speed, JSON cleanliness, and script output:

```powershell
node scripts/translate-local.mjs bn --url http://127.0.0.1:8000/v1 --model <YOUR_MODEL_NAME> --chapter 2 --limit 10
```

Check that:
- It finishes cleanly with `ok (10/10)` for verses and `ok (4/4)` for insights.
- Open `public/data/verses-bn.json` and confirm real Bengali text (no `<think>` tags, no English).

### Step 2 — Run Full Translation (Fully Resumable!)
Run the full language — you can press `Ctrl+C` anytime and re-run the **exact same command** to resume right where it stopped:

```powershell
node scripts/translate-local.mjs bn --url http://127.0.0.1:8000/v1 --model <YOUR_MODEL_NAME>
```

> **Tip:** To run faster in two clean halves, run `--layer verses` first, then `--layer insights`.

### Step 3 — Repair Any Missed / Failed Entries
If a few batches timed out or had bad JSON, re-run with `--repair` (only touches missing, empty, or wrong-script IDs):

```powershell
node scripts/translate-local.mjs bn --url http://127.0.0.1:8000/v1 --model <YOUR_MODEL_NAME> --repair
```

*(If any single verse keeps failing, pass `--verse-batch 1` or `--insight-batch 1` with `--repair`.)*

### Step 4 — Generate English Back-Translation Sanity Report
Because you don't read all 20 languages, generate the 20-verse back-translation table:

```powershell
node scripts/translate-local.mjs bn --url http://127.0.0.1:8000/v1 --model <YOUR_MODEL_NAME> --backtranslate
```

Open `docs/translation-reports/bn-backtranslate.md` and scan **Original EN** vs **Back-Translated EN** for:
- `2-47` (karma without clinging to fruit)
- `4-7` / `4-8` (whenever dharma declines)
- `11-32` (I am Time)
- `18-45` (perfection through one's own natural duty — *not* lotus leaf!)
- `18-66` (surrender)

### Step 5 — Hand Back to Antigravity (Minimal Tokens!)
Tell me: **"`bn` verses, insights, and backtranslate are ready."**
I will do the tiny remaining integration in **1 turn (zero subagents)**:
1. Add `UI_STRINGS.bn` (~95 short labels) to `src/data/uiStrings.js`.
2. Add `LOCALIZED_META.bn` (18 chapter titles/subtitles + 29 verse tags) to `src/data/localizedMeta.js`.
3. Flip `available: true` in `src/data/verses.js`.
4. Run `node scripts/validate-lang.mjs bn` (**must show `[PASS]` with 0 errors**) and `npm run build`.
5. Update `docs/LANGUAGE_ROLLOUT_PLAN.md`.

### Step 6 — Batched Visual QA (Once per 3–4 Languages)
Instead of checking every single language one-by-one, finish **3–4 languages**, then do **one** browser pass checking:
- Proper script font loads (no tofu boxes `□`, no clipped ascenders/descenders)
- Top bar & bottom dock fit at `390×844` mobile width
- Localized chapter titles, theme pill, Deeper Meaning, and Modern Take
- `9:16` & `1:1` Share cards with `GitaZ` watermark

---

## Remaining Language Queue

- **Wave 1 (Indian — 8 left):** `bn`, `gu`, `pa`, `ta`, `te`, `kn`, `or`, `ml`
- **Wave 2 (High-Reach Intl — 6):** `es`, `fr`, `de`, `pt-BR`, `ja`, `zh-CN`
- **Wave 3 (Remaining Intl — 6):** `ko`, `ru`, `it`, `nl`, `pl`, `tr`

---

## Success Criteria Checklist (Per Language)

- [ ] `public/data/verses-<lang>.json` — **701/701** hyphenated IDs, right script, no English clones
- [ ] `public/data/insights-<lang>.json` — **701/701** entries, both `explanation` and `genzTake` non-empty
- [ ] `docs/translation-reports/<lang>-backtranslate.md` — 20 landmark verses match meaning
- [ ] `UI_STRINGS.<lang>` & `LOCALIZED_META.<lang>` — 100% key parity (no missing UI/chapters/tags)
- [ ] `node scripts/validate-lang.mjs <lang>` → **`[PASS]` (0 errors, 0 warnings)**
- [ ] `npm run build` → **0 errors**
- [ ] Verified in browser during the wave QA pass
