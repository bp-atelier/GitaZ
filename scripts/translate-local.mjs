import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const chaptersPath = path.join(rootDir, 'src', 'data', 'chapters.json');
const publicDataDir = path.join(rootDir, 'public', 'data');
const reportsDir = path.join(rootDir, 'docs', 'translation-reports');

const LANGUAGE_NAMES = {
  bn: 'Bengali (বাংলা)',
  gu: 'Gujarati (ગુજરાતી)',
  pa: 'Punjabi (ਪੰਜਾਬੀ — Gurmukhi script)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
  kn: 'Kannada (ಕನ್ನಡ)',
  or: 'Odia (ଓଡ଼ିଆ)',
  ml: 'Malayalam (മലയാളം)',
  'zh-CN': 'Simplified Chinese (简体中文)',
  es: 'Spanish (Español)',
  de: 'German (Deutsch)',
  ja: 'Japanese (日本語)',
  fr: 'French (Français)',
  'pt-BR': 'Brazilian Portuguese (Português do Brasil)',
  ko: 'Korean (한국어)',
  ru: 'Russian (Русский)',
  it: 'Italian (Italiano)',
  nl: 'Dutch (Nederlands)',
  pl: 'Polish (Polski)',
  tr: 'Turkish (Türkçe)',
};

const LANDMARK_IDS = [
  '1-1', '1-47', '2-11', '2-20', '2-47', '2-70', '3-19', '3-35',
  '4-7', '4-8', '5-10', '6-5', '6-35', '9-22', '11-32', '12-13',
  '15-15', '18-45', '18-66', '18-78',
];

const SCRIPT_RANGES = {
  bn: /[\u0980-\u09FF]/,
  pa: /[\u0A00-\u0A7F]/,
  gu: /[\u0A80-\u0AFF]/,
  or: /[\u0B00-\u0B7F]/,
  ta: /[\u0B80-\u0BFF]/,
  te: /[\u0C00-\u0C7F]/,
  kn: /[\u0C80-\u0CFF]/,
  ml: /[\u0D00-\u0D7F]/,
  'zh-CN': /[\u4E00-\u9FFF]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
  ko: /[\uAC00-\uD7AF\u1100-\u11FF]/,
  ru: /[\u0400-\u04FF]/,
};

const DEFAULT_URL = process.env.LOCAL_LLM_URL || 'http://127.0.0.1:8000/v1';
const DEFAULT_MODEL = process.env.LOCAL_LLM_MODEL || 'local-model';
const DEFAULT_KEY = process.env.LOCAL_LLM_API_KEY || 'not-needed';

function parseArgs(argv) {
  const opts = {
    lang: null,
    url: DEFAULT_URL,
    model: DEFAULT_MODEL,
    apiKey: DEFAULT_KEY,
    layer: 'all', // all | verses | insights
    verseBatch: 10,
    insightBatch: 4,
    temperature: 0.15,
    maxTokens: 4096,
    repair: false,
    backtranslate: false,
    dryRun: false,
    limit: Infinity,
    chapter: null,
    think: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--') && !opts.lang) {
      opts.lang = a;
    } else if (a === '--url') {
      opts.url = argv[++i];
    } else if (a === '--model') {
      opts.model = argv[++i];
    } else if (a === '--api-key') {
      opts.apiKey = argv[++i];
    } else if (a === '--layer') {
      opts.layer = argv[++i];
    } else if (a === '--verse-batch') {
      opts.verseBatch = Number(argv[++i]);
    } else if (a === '--insight-batch') {
      opts.insightBatch = Number(argv[++i]);
    } else if (a === '--temperature') {
      opts.temperature = Number(argv[++i]);
    } else if (a === '--max-tokens') {
      opts.maxTokens = Number(argv[++i]);
    } else if (a === '--limit') {
      opts.limit = Number(argv[++i]);
    } else if (a === '--chapter') {
      opts.chapter = Number(argv[++i]);
    } else if (a === '--repair') {
      opts.repair = true;
    } else if (a === '--backtranslate') {
      opts.backtranslate = true;
    } else if (a === '--dry-run') {
      opts.dryRun = true;
    } else if (a === '--think') {
      opts.think = true;
    } else if (a === '--help' || a === '-h') {
      printHelp();
      process.exit(0);
    }
  }
  return opts;
}

function printHelp() {
  console.log(`
GitaZ Local Bulk Translator (zero external deps, checkpoint/resume)

Usage:
  node scripts/translate-local.mjs <lang-code> [options]

Examples:
  node scripts/translate-local.mjs bn --url http://127.0.0.1:8080/v1 --model Qwen4-35B
  node scripts/translate-local.mjs bn --layer verses --chapter 2 --limit 20
  node scripts/translate-local.mjs bn --repair
  node scripts/translate-local.mjs bn --backtranslate

Options:
  --url <base>         OpenAI-compatible API base (default: LOCAL_LLM_URL or http://127.0.0.1:8000/v1)
                       Unsloth/llama.cpp: usually http://127.0.0.1:8080/v1 or :8000/v1
                       Ollama:            http://127.0.0.1:11434/v1
  --model <name>       Model name (default: LOCAL_LLM_MODEL or local-model)
  --api-key <key>      Optional API key (default: not-needed)
  --layer <mode>       all | verses | insights (default: all)
  --verse-batch <n>    Verses per LLM call (default: 10)
  --insight-batch <n>  Insights per LLM call (default: 4)
  --chapter <n>        Only process chapter n (1-18)
  --limit <n>          Max items to translate in this run (great for smoke tests)
  --repair             Re-translate only missing, empty, or wrong-script entries
  --backtranslate      Translate 20 landmark verses back to English -> docs/translation-reports/<lang>-backtranslate.md
  --temperature <n>    Sampling temperature (default: 0.15)
  --max-tokens <n>     Max output tokens per batch (default: 4096)
  --think              Allow model thinking tags (default: disabled for speed)
  --dry-run            Show what would be translated without calling the LLM
`);
}

function readJson(filePath, fallback = {}) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJsonAtomic(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data), 'utf8');
  fs.renameSync(tmpPath, filePath);
}

function stripThinkingAndFences(raw) {
  let text = String(raw || '').trim();
  // Remove <think>...</think> blocks emitted by reasoning models
  text = text.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  // Remove markdown ```json ... ``` fences
  const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenceMatch) text = fenceMatch[1].trim();
  // Fallback: slice from first '{' to last '}'
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1);
  }
  return text;
}

function isScriptValid(text, lang) {
  const regex = SCRIPT_RANGES[lang];
  if (!regex) return true;
  return regex.test(String(text || ''));
}

async function callLocalLLM({ url, model, apiKey, system, user, temperature, maxTokens, think }) {
  const endpoint = `${url.replace(/\/+$/, '')}/chat/completions`;
  const userContent = think ? user : `${user}\n/no_think`;
  const body = {
    model,
    temperature,
    max_tokens: maxTokens,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: userContent },
    ],
  };

  if (!think) {
    body.chat_template_kwargs = { enable_thinking: false };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} from ${endpoint}: ${errText.slice(0, 300)}`);
  }

  const json = await res.json();
  const content = json?.choices?.[0]?.message?.content;
  if (!content) throw new Error('Empty response content from local LLM');
  return content;
}

function glossaryBlock(langName) {
  return `Sacred terminology rules for ${langName} (keep consistent across every verse):
- Dharma: preserve the local sacred equivalent (or "Dharma" in Latin scripts); never flatten to just "religion".
- Karma: preserve concept of action/duty and moral consequence.
- Atman / Self: distinguish clearly from ordinary ego or mind.
- Yoga: spiritual discipline, union, or steadiness of mind.
- Moksha: liberation from bondage.
- Bhakti: devotion (never "blind faith").
- Gunas: Sattva, Rajas, Tamas — use standard local Sanskritic terms or transliteration.
- Arjuna / Krishna: use standard traditional spellings for ${langName}.
- Brand name "GitaZ" must stay exact English if it ever appears.
- Do NOT include scholarly footnotes, square brackets [...], or danda markers (। / ॥) in prose unless natural for verse punctuation in the target script.`;
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function translateVerseBatch(opts, langName, batchItems, enVerses, saVerses, hiVerses) {
  const payload = {};
  for (const v of batchItems) {
    payload[v.id] = {
      sa: saVerses[v.id] || '',
      en: enVerses[v.id] || '',
      hi: hiVerses[v.id] || '',
    };
  }

  const system = `You are a careful literary translator translating the classic philosophical scripture Srimad Bhagavad Gita into ${langName}.
Style: calm, dignified, clear, slightly poetic editorial prose.
${glossaryBlock(langName)}
CRITICAL: Return ONLY a valid flat JSON object mapping each exact hyphenated verse ID to its translated string: { "1-1": "...", ... }. No commentary, no markdown, no extra keys.`;

  const user = `Translate these ${batchItems.length} Bhagavad Gita verses into ${langName}. Anchor faithfully on "sa" (original Sanskrit), with "en" and "hi" for clarity. Return ONLY valid JSON with exact IDs: ${batchItems.map((b) => b.id).join(', ')}.

${JSON.stringify(payload, null, 2)}`;

  const raw = await callLocalLLM({
    url: opts.url,
    model: opts.model,
    apiKey: opts.apiKey,
    system,
    user,
    temperature: opts.temperature,
    maxTokens: opts.maxTokens,
    think: opts.think,
  });

  const parsed = JSON.parse(stripThinkingAndFences(raw));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Parsed verse response is not a JSON object');
  }
  return parsed;
}

async function translateInsightBatch(opts, langName, batchItems, targetVerses, enInsights, hiInsights) {
  const payload = {};
  for (const v of batchItems) {
    payload[v.id] = {
      verse: targetVerses[v.id] || '',
      explanationEn: enInsights[v.id]?.explanation || '',
      explanationHi: hiInsights[v.id]?.explanationHi || '',
      genzTakeEn: enInsights[v.id]?.genzTake || '',
    };
  }

  const system = `You are a careful philosophical editor writing GitaZ study notes in ${langName} for the classic scripture Srimad Bhagavad Gita.
For each verse ID, produce TWO fields:
- "explanation": 2–3 clear, dignified, faithful sentences explaining the deeper meaning (omit messy cross-references and bracketed footnotes).
- "genzTake": 1–2 warm, relatable, modern sentences capturing the practical takeaway for daily life today.
${glossaryBlock(langName)}
CRITICAL: Return ONLY a valid JSON object matching: { "1-1": { "explanation": "...", "genzTake": "..." }, ... }. No markdown, no extra keys, no English fallback.`;

  const user = `Write localized "explanation" and "genzTake" in ${langName} for these ${batchItems.length} verses. Return ONLY valid JSON with exact IDs: ${batchItems.map((b) => b.id).join(', ')}.

${JSON.stringify(payload, null, 2)}`;

  const raw = await callLocalLLM({
    url: opts.url,
    model: opts.model,
    apiKey: opts.apiKey,
    system,
    user,
    temperature: opts.temperature,
    maxTokens: opts.maxTokens,
    think: opts.think,
  });

  const parsed = JSON.parse(stripThinkingAndFences(raw));
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Parsed insight response is not a JSON object');
  }
  return parsed;
}

async function runWithRetry(label, fn, maxAttempts = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      console.warn(`  [Retry ${attempt}/${maxAttempts}] ${label}: ${err.message}`);
    }
  }
  throw lastErr;
}

async function runBacktranslation(opts, langName, targetVerses, enVerses) {
  const sample = LANDMARK_IDS.filter((id) => targetVerses[id]).map((id) => ({
    id,
    translated: targetVerses[id],
  }));

  if (sample.length === 0) {
    console.error('No translated landmark verses found yet.');
    process.exit(1);
  }

  console.log(`Back-translating ${sample.length} landmark verses from ${langName} -> English...`);
  const payload = Object.fromEntries(sample.map((s) => [s.id, s.translated]));
  const system = `You are a literal translator. Translate each ${langName} Bhagavad Gita verse literally back into clear English. Do NOT quote a memorized English translation — translate ONLY what the ${langName} text actually says. Return ONLY valid flat JSON { "id": "english", ... }.`;
  const user = JSON.stringify(payload, null, 2);

  const raw = await runWithRetry('backtranslate', () =>
    callLocalLLM({
      url: opts.url,
      model: opts.model,
      apiKey: opts.apiKey,
      system,
      user,
      temperature: 0.1,
      maxTokens: opts.maxTokens,
      think: opts.think,
    })
  );
  const backEn = JSON.parse(stripThinkingAndFences(raw));

  fs.mkdirSync(reportsDir, { recursive: true });
  const reportPath = path.join(reportsDir, `${opts.lang}-backtranslate.md`);
  const lines = [
    `# Back-Translation Sanity Check — ${langName} (\`${opts.lang}\`)`,
    '',
    `Model: \`${opts.model}\`  |  Date: ${new Date().toISOString().slice(0, 10)}`,
    '',
    'Compare **Original English** vs **Back-Translated from ' + langName + '** to spot dropped lines, inverted meanings, or hallucinations.',
    '',
    '| ID | Original EN | Target (' + opts.lang + ') | Back-Translated EN |',
    '|---|---|---|---|',
  ];

  for (const s of sample) {
    const clean = (t) => String(t || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
    lines.push(`| \`${s.id}\` | ${clean(enVerses[s.id])} | ${clean(s.translated)} | ${clean(backEn[s.id])} |`);
  }

  fs.writeFileSync(reportPath, lines.join('\n') + '\n', 'utf8');
  console.log(`Saved report: ${path.relative(rootDir, reportPath)}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.lang || !LANGUAGE_NAMES[opts.lang]) {
    console.error('Provide a supported language code. Supported:', Object.keys(LANGUAGE_NAMES).join(', '));
    printHelp();
    process.exit(1);
  }

  const langName = LANGUAGE_NAMES[opts.lang];
  const chaptersMeta = readJson(chaptersPath);
  const enVerses = readJson(path.join(publicDataDir, 'verses-en.json'));
  const saVerses = readJson(path.join(publicDataDir, 'verses-sa.json'));
  const hiVerses = readJson(path.join(publicDataDir, 'verses-hi.json'));
  const enInsights = readJson(path.join(publicDataDir, 'insights-en.json'));
  const hiInsights = readJson(path.join(publicDataDir, 'insights-hi.json'));

  const versesOutPath = path.join(publicDataDir, `verses-${opts.lang}.json`);
  const insightsOutPath = path.join(publicDataDir, `insights-${opts.lang}.json`);

  const targetVerses = readJson(versesOutPath, {});
  const targetInsights = readJson(insightsOutPath, {});

  if (opts.backtranslate) {
    await runBacktranslation(opts, langName, targetVerses, enVerses);
    return;
  }

  let items = chaptersMeta.verseIndex;
  if (opts.chapter != null) {
    items = items.filter((v) => v.chapter === opts.chapter);
  }

  console.log(`\n=== GitaZ Local Translator: ${langName} (${opts.lang}) ===`);
  console.log(`Server: ${opts.url}  |  Model: ${opts.model}  |  Layer: ${opts.layer}\n`);

  // --- LAYER 1: VERSES ---
  if (opts.layer === 'all' || opts.layer === 'verses') {
    const todoVerses = items
      .filter((v) => {
        const val = String(targetVerses[v.id] || '').trim();
        if (!val) return true;
        if (opts.lang !== 'en' && val === String(enVerses[v.id] || '').trim()) return true;
        if (!isScriptValid(val, opts.lang)) return true;
        return false;
      })
      .slice(0, opts.limit);

    console.log(`Verses pending: ${todoVerses.length} / ${items.length}`);
    if (!opts.dryRun && todoVerses.length > 0) {
      const batches = chunk(todoVerses, opts.verseBatch);
      let completed = 0;

      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];
        const label = `verses batch ${i + 1}/${batches.length} (${batch[0].id}..${batch[batch.length - 1].id})`;
        process.stdout.write(`  → ${label} ... `);
        const t0 = Date.now();
        try {
          const parsed = await runWithRetry(label, () =>
            translateVerseBatch(opts, langName, batch, enVerses, saVerses, hiVerses)
          );
          let accepted = 0;
          for (const v of batch) {
            const val = String(parsed[v.id] || '').trim();
            if (val && val !== String(enVerses[v.id] || '').trim() && isScriptValid(val, opts.lang)) {
              targetVerses[v.id] = val;
              accepted++;
            }
          }
          // Save checkpoint in canonical verse order
          const ordered = {};
          for (const v of chaptersMeta.verseIndex) {
            if (targetVerses[v.id] != null) ordered[v.id] = targetVerses[v.id];
          }
          writeJsonAtomic(versesOutPath, ordered);
          completed += accepted;
          console.log(`ok (${accepted}/${batch.length}) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        } catch (err) {
          console.log(`FAILED: ${err.message}`);
        }
      }
      console.log(`Verses saved this run: ${completed}. Total present: ${Object.keys(targetVerses).length}/${chaptersMeta.totalVerses}\n`);
    }
  }

  // --- LAYER 2: INSIGHTS (explanation + genzTake) ---
  if (opts.layer === 'all' || opts.layer === 'insights') {
    const todoInsights = items
      .filter((v) => {
        const entry = targetInsights[v.id];
        const exp = String(entry?.explanation || '').trim();
        const genz = String(entry?.genzTake || '').trim();
        if (!exp || !genz) return true;
        if (!isScriptValid(exp, opts.lang) || !isScriptValid(genz, opts.lang)) return true;
        return false;
      })
      .slice(0, opts.limit);

    console.log(`Insights pending: ${todoInsights.length} / ${items.length}`);
    if (!opts.dryRun && todoInsights.length > 0) {
      const batches = chunk(todoInsights, opts.insightBatch);
      let completed = 0;

      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];
        const label = `insights batch ${i + 1}/${batches.length} (${batch[0].id}..${batch[batch.length - 1].id})`;
        process.stdout.write(`  → ${label} ... `);
        const t0 = Date.now();
        try {
          const parsed = await runWithRetry(label, () =>
            translateInsightBatch(opts, langName, batch, targetVerses, enInsights, hiInsights)
          );
          let accepted = 0;
          for (const v of batch) {
            const exp = String(parsed[v.id]?.explanation || '').trim();
            const genz = String(parsed[v.id]?.genzTake || '').trim();
            if (exp && genz && isScriptValid(exp, opts.lang) && isScriptValid(genz, opts.lang)) {
              targetInsights[v.id] = { explanation: exp, genzTake: genz };
              accepted++;
            }
          }
          const ordered = {};
          for (const v of chaptersMeta.verseIndex) {
            if (targetInsights[v.id] != null) ordered[v.id] = targetInsights[v.id];
          }
          writeJsonAtomic(insightsOutPath, ordered);
          completed += accepted;
          console.log(`ok (${accepted}/${batch.length}) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        } catch (err) {
          console.log(`FAILED: ${err.message}`);
        }
      }
      console.log(`Insights saved this run: ${completed}. Total present: ${Object.keys(targetInsights).length}/${chaptersMeta.totalVerses}\n`);
    }
  }

  console.log(`Next check: node scripts/validate-lang.mjs ${opts.lang}`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
