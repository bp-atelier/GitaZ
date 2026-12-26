import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const chaptersPath = path.join(rootDir, 'src', 'data', 'chapters.json');
const publicDataDir = path.join(rootDir, 'public', 'data');
const reportsDir = path.join(rootDir, 'docs', 'translation-reports');
const detailsDir = path.join(reportsDir, 'qa-details');

const TRANSLATED_LANGS = [
  'bn', 'pa', 'gu', 'ta', 'te', 'kn', 'or', 'ml',
  'zh-CN', 'ja', 'ko', 'ru',
  'es', 'de', 'fr', 'pt-BR', 'it', 'nl', 'pl', 'tr',
];

const NON_LATIN_LANGS = new Set([
  'bn', 'pa', 'gu', 'ta', 'te', 'kn', 'or', 'ml',
  'zh-CN', 'ja', 'ko', 'ru',
]);

const DANDA_ALLOWED = new Set(['bn', 'or', 'pa']);

const INDIC_REGEX = {
  deva: /[\u0900-\u0963\u0966-\u097F]+/g,
  bn: /[\u0980-\u09FF]+/g,
  pa: /[\u0A00-\u0A7F]+/g,
  gu: /[\u0A80-\u0AFF]+/g,
  or: /[\u0B00-\u0B7F]+/g,
  ta: /[\u0B80-\u0BFF]+/g,
  te: /[\u0C00-\u0C7F]+/g,
  kn: /[\u0C80-\u0CFF]+/g,
  ml: /[\u0D00-\u0D7F]+/g,
};

const OTHER_SCRIPTS = {
  cjk: /[\u4E00-\u9FFF\u3400-\u4DBF]+/g,
  kana: /[\u3040-\u30FF\u31F0-\u31FF]+/g,
  hangul: /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]+/g,
  cyrillic: /[\u0400-\u04FF]+/g,
  arabic: /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+/g,
  misc: /[\u0370-\u03FF\u0530-\u058F\u0590-\u05FF\u0E00-\u0E7F\u0F00-\u0FFF\u1000-\u109F\u10A0-\u10FF\u1200-\u137F\u1780-\u17FF]+/g,
};

const ALLOW_LATIN = new Set([
  'gitaz', 'upi', 'id', 'ok', 'dna', 'rna', 'tv', 'ai', 'wi-fi', 'wifi',
  'gps', 'ceo', 'dm', 'irl', 'pov', 'fomo', 'vip', 'kpi', 'roi', 'vs', 'etc',
  'url', 'pdf', 'http', 'https',
]);

const LATIN_TOKEN_RE = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:[-'][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g;

// Unambiguously English words unlikely to be valid in es/de/fr/pt-BR/it/nl/pl/tr.
const EN_LEAK_RE = /\b(wherever|whereby|whereas|however|therefore|because|without|always|should|would|could|shall|unto|verily|behold|righteous|righteousness|battlefield|mighty-armed|abandoning|knowledge|wisdom|ignorance|throughout|themselves|ourselves|yourself|everything|something|anything|nothing|between|through|against|towards|beneath|beyond|although|whether|neither|whose|which|their|these|those|while|where|whence|thence|hereby|thereby|already|perhaps|indeed|merely|truly|really|actually|especially|suddenly|steadfast|unwavering|effortless|overwhelmed|establishment|consuming)\b/gi;

const ARTIFACT_RES = [
  { label: 'object_object', re: /\[object\s+[^\]]*\]/i },
  { label: 'replacement_char', re: /\uFFFD/ },
  { label: 'triple_q', re: /\?\?\?/ },
  { label: 'mustache', re: /\{\{|\}\}/ },
  { label: 'special_tok', re: /<\||\|>/ },
  { label: 'code_fence', re: /```/ },
  { label: 'undefined_or_nan', re: /\b(undefined|NaN)\b/ },
  { label: 'llm_preamble', re: /^(Here is|Here's|Sure,|Certainly,|Translation:|Note:|Output:|Explanation:|Modern Take:)/i },
  { label: 'verse_marker_leak', re: /\|\|\s*\d+\s*[-.:]\s*\d+\s*\|\|/ },
];

const VERSE_RATIO_BOUNDS = {
  'zh-CN': [0.16, 0.90],
  ja: [0.22, 1.25],
  ko: [0.30, 1.35],
  defaultNonLatin: [0.45, 1.95],
  latin: [0.50, 1.85],
};

function getVerseBounds(lang) {
  if (VERSE_RATIO_BOUNDS[lang]) return VERSE_RATIO_BOUNDS[lang];
  return NON_LATIN_LANGS.has(lang) ? VERSE_RATIO_BOUNDS.defaultNonLatin : VERSE_RATIO_BOUNDS.latin;
}

function getInsightBounds(lang) {
  if (lang === 'zh-CN') return [0.05, 1.80];
  if (lang === 'ja' || lang === 'ko') return [0.08, 2.20];
  return [0.10, 3.00];
}

function uniqueMatches(text, re) {
  const copy = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`);
  const found = new Set();
  let m;
  while ((m = copy.exec(text)) !== null) {
    found.add(m[0]);
    if (found.size >= 12) break;
  }
  return [...found];
}

function snippet(text, maxLen = 140) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}

function checkText(lang, text, enText, isVerse, isInsightExplanation) {
  const issues = [];
  if (typeof text !== 'string') {
    issues.push({ severity: 'critical', code: 'non_string', detail: `type=${typeof text}` });
    return issues;
  }
  const trimmed = text.trim();
  if (!trimmed) {
    issues.push({ severity: 'critical', code: 'empty', detail: '' });
    return issues;
  }

  for (const { label, re } of ARTIFACT_RES) {
    if (re.test(trimmed)) {
      issues.push({ severity: 'critical', code: label, detail: snippet(trimmed) });
    }
  }
  if (/^null$/i.test(trimmed)) {
    issues.push({ severity: 'critical', code: 'literal_null', detail: trimmed });
  }
  if (enText && trimmed === String(enText).trim()) {
    issues.push({ severity: 'critical', code: 'same_as_en', detail: snippet(trimmed) });
  }

  // Foreign Indic scripts
  for (const [scriptCode, re] of Object.entries(INDIC_REGEX)) {
    if (scriptCode === lang) continue;
    const hits = uniqueMatches(trimmed, re);
    if (hits.length > 0) {
      issues.push({ severity: 'script', code: `foreign_${scriptCode}`, detail: hits.join(', ') });
    }
  }
  // Devanagari danda punctuation outside Indic languages that legitimately use it
  if (!DANDA_ALLOWED.has(lang) && /[\u0964\u0965]/.test(trimmed)) {
    issues.push({ severity: 'script', code: 'stray_danda', detail: '।/॥' });
  }

  // CJK / Kana / Hangul / Cyrillic / Arabic / Misc scripts
  const cjkHits = uniqueMatches(trimmed, OTHER_SCRIPTS.cjk);
  if (cjkHits.length > 0) {
    if (lang === 'ko') {
      issues.push({ severity: 'review', code: 'ko_hanja_or_cjk', detail: cjkHits.join(', ') });
    } else if (lang !== 'zh-CN' && lang !== 'ja') {
      issues.push({ severity: 'script', code: 'foreign_cjk', detail: cjkHits.join(', ') });
    }
  }
  if (lang !== 'ja') {
    const hits = uniqueMatches(trimmed, OTHER_SCRIPTS.kana);
    if (hits.length > 0) issues.push({ severity: 'script', code: 'foreign_kana', detail: hits.join(', ') });
  }
  if (lang !== 'ko') {
    const hits = uniqueMatches(trimmed, OTHER_SCRIPTS.hangul);
    if (hits.length > 0) issues.push({ severity: 'script', code: 'foreign_hangul', detail: hits.join(', ') });
  }
  if (lang !== 'ru') {
    const hits = uniqueMatches(trimmed, OTHER_SCRIPTS.cyrillic);
    if (hits.length > 0) issues.push({ severity: 'script', code: 'foreign_cyrillic', detail: hits.join(', ') });
  }
  const arabHits = uniqueMatches(trimmed, OTHER_SCRIPTS.arabic);
  if (arabHits.length > 0) {
    issues.push({ severity: 'script', code: 'foreign_arabic', detail: arabHits.join(', ') });
  }
  const miscHits = uniqueMatches(trimmed, OTHER_SCRIPTS.misc);
  if (miscHits.length > 0) {
    issues.push({ severity: 'script', code: 'foreign_misc', detail: miscHits.join(', ') });
  }

  // Latin / English / IAST tokens in non-Latin languages
  if (NON_LATIN_LANGS.has(lang)) {
    const latinHits = uniqueMatches(trimmed, LATIN_TOKEN_RE).filter(
      (tok) => !ALLOW_LATIN.has(tok.toLowerCase())
    );
    if (latinHits.length > 0) {
      issues.push({ severity: 'latin', code: 'latin_in_nonlatin', detail: latinHits.slice(0, 10).join(', ') });
    }
  } else {
    // Unambiguous English leak hints in European/Latin-script languages
    const enHits = uniqueMatches(trimmed, EN_LEAK_RE);
    if (enHits.length > 0) {
      issues.push({ severity: 'review', code: 'en_word_leak', detail: enHits.slice(0, 10).join(', ') });
    }
  }

  // Length anomaly check (catches dropped/swapped/truncated verses)
  const enLen = enText ? String(enText).trim().length : 0;
  if (isVerse && enLen >= 40) {
    const ratio = trimmed.length / enLen;
    const [minR, maxR] = getVerseBounds(lang);
    if (ratio < minR || ratio > maxR) {
      issues.push({
        severity: 'review',
        code: ratio < minR ? 'length_too_short' : 'length_too_long',
        detail: `ratio=${ratio.toFixed(2)} (len=${trimmed.length}, en=${enLen})`,
      });
    }
  } else if (isInsightExplanation && enLen >= 100) {
    const ratio = trimmed.length / enLen;
    const [minR, maxR] = getInsightBounds(lang);
    if (ratio < minR || ratio > maxR) {
      issues.push({
        severity: 'review',
        code: ratio < minR ? 'exp_ratio_low' : 'exp_ratio_high',
        detail: `ratio=${ratio.toFixed(2)} (len=${trimmed.length}, en=${enLen})`,
      });
    }
  }

  return issues;
}

function auditLanguage(lang, expectedIds, enVerses, enInsights) {
  const versesPath = path.join(publicDataDir, `verses-${lang}.json`);
  const insightsPath = path.join(publicDataDir, `insights-${lang}.json`);
  const verses = JSON.parse(fs.readFileSync(versesPath, 'utf8'));
  const insights = JSON.parse(fs.readFileSync(insightsPath, 'utf8'));

  const summary = {
    lang,
    versesCritical: 0,
    versesScript: 0,
    versesLatin: 0,
    versesReview: 0,
    versesDuplicate: 0,
    insightsCritical: 0,
    insightsScript: 0,
    insightsLatin: 0,
    insightsReview: 0,
    byChapter: {},
    uniqueLatinTokens: {},
    criticalIds: [],
    scriptIds: [],
    latinIds: [],
    duplicateGroups: [],
    entries: {},
  };

  for (let ch = 1; ch <= 18; ch++) {
    summary.byChapter[ch] = { critical: 0, script: 0, latin: 0, review: 0 };
  }

  const seenVerseText = new Map();

  for (const id of expectedIds) {
    const ch = Number(id.split('-')[0]);
    const entryIssues = { verse: [], explanation: [], genzTake: [] };

    // Verse
    if (!(id in verses)) {
      entryIssues.verse.push({ severity: 'critical', code: 'missing', detail: '' });
    } else {
      const val = verses[id];
      entryIssues.verse.push(...checkText(lang, val, enVerses[id], true, false));
      if (typeof val === 'string' && val.trim().length > 20 && val.trim() !== '[object Object]') {
        const normVal = val.replace(/\s+/g, ' ').trim();
        if (!seenVerseText.has(normVal)) seenVerseText.set(normVal, []);
        seenVerseText.get(normVal).push(id);
      }
    }

    // Insight
    const ins = insights[id];
    const enIns = enInsights[id] || {};
    if (!ins || typeof ins !== 'object') {
      entryIssues.explanation.push({ severity: 'critical', code: 'missing_insight', detail: '' });
    } else {
      entryIssues.explanation.push(...checkText(lang, ins.explanation, enIns.explanation, false, true));
      entryIssues.genzTake.push(...checkText(lang, ins.genzTake, enIns.genzTake, false, false));
    }

    const vSevs = new Set(entryIssues.verse.map((x) => x.severity));
    const iSevs = new Set([...entryIssues.explanation, ...entryIssues.genzTake].map((x) => x.severity));

    if (vSevs.has('critical')) summary.versesCritical++;
    if (vSevs.has('script')) summary.versesScript++;
    if (vSevs.has('latin')) summary.versesLatin++;
    if (vSevs.has('review')) summary.versesReview++;

    if (iSevs.has('critical')) summary.insightsCritical++;
    if (iSevs.has('script')) summary.insightsScript++;
    if (iSevs.has('latin')) summary.insightsLatin++;
    if (iSevs.has('review')) summary.insightsReview++;

    const allIssues = [...entryIssues.verse, ...entryIssues.explanation, ...entryIssues.genzTake];
    if (allIssues.length > 0) {
      const allSevs = new Set(allIssues.map((x) => x.severity));
      if (allSevs.has('critical')) {
        summary.byChapter[ch].critical++;
        summary.criticalIds.push(id);
      }
      if (allSevs.has('script')) {
        summary.byChapter[ch].script++;
        summary.scriptIds.push(id);
      }
      if (allSevs.has('latin')) {
        summary.byChapter[ch].latin++;
        summary.latinIds.push(id);
      }
      if (allSevs.has('review')) {
        summary.byChapter[ch].review++;
      }

      // Track top Latin tokens for non-Latin languages
      if (NON_LATIN_LANGS.has(lang)) {
        for (const iss of allIssues) {
          if (iss.code === 'latin_in_nonlatin') {
            for (const tok of iss.detail.split(', ')) {
              summary.uniqueLatinTokens[tok] = (summary.uniqueLatinTokens[tok] || 0) + 1;
            }
          }
        }
      }

      const compact = {};
      if (entryIssues.verse.length) compact.verse = entryIssues.verse;
      if (entryIssues.explanation.length) compact.explanation = entryIssues.explanation;
      if (entryIssues.genzTake.length) compact.genzTake = entryIssues.genzTake;
      summary.entries[id] = compact;
    }
  }

  for (const [text, ids] of seenVerseText.entries()) {
    if (ids.length > 1) {
      summary.versesDuplicate += ids.length;
      summary.duplicateGroups.push({ ids, sample: snippet(text, 90) });
    }
  }

  // Keep only top 40 Latin tokens in JSON to stay compact & readable
  const topTokens = Object.entries(summary.uniqueLatinTokens)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 40);
  summary.uniqueLatinTokenCount = Object.keys(summary.uniqueLatinTokens).length;
  summary.topLatinTokens = topTokens;
  delete summary.uniqueLatinTokens;

  return summary;
}

const args = process.argv.slice(2);
const writeReport = args.includes('--write-report');
const requestedLangs = args.filter((a) => !a.startsWith('--'));
const targetLangs = requestedLangs.length > 0 ? requestedLangs : TRANSLATED_LANGS;

const chaptersMeta = JSON.parse(fs.readFileSync(chaptersPath, 'utf8'));
const expectedIds = chaptersMeta.verseIndex.map((v) => v.id);
const enVerses = JSON.parse(fs.readFileSync(path.join(publicDataDir, 'verses-en.json'), 'utf8'));
const enInsights = JSON.parse(fs.readFileSync(path.join(publicDataDir, 'insights-en.json'), 'utf8'));

if (writeReport) {
  fs.mkdirSync(detailsDir, { recursive: true });
}

const results = [];
for (const lang of targetLangs) {
  const res = auditLanguage(lang, expectedIds, enVerses, enInsights);
  results.push(res);
  if (writeReport) {
    fs.writeFileSync(path.join(detailsDir, `${lang}.json`), `${JSON.stringify(res, null, 2)}\n`, 'utf8');
  }
}

// Compute severity score for suggested fix priority
const ranked = [...results].sort((a, b) => {
  const score = (r) =>
    (r.versesCritical + r.insightsCritical) * 100 +
    (r.versesScript + r.insightsScript) * 10 +
    (r.versesLatin + r.insightsLatin) * 2 +
    r.versesDuplicate * 20;
  return score(b) - score(a);
});

const dateStr = new Date().toISOString().slice(0, 10);
const lines = [
  '# Strict Multi-Language QA Audit Report',
  '',
  `Generated: ${dateStr} by \`node scripts/audit-translations.mjs --write-report\``,
  '',
  '> [!IMPORTANT]',
  '> This automated audit catches **corruption, cross-script contamination, untranslated Latin/English leaks, duplicate verses, and length anomalies** across all **701 verses + 701 insights** per language.',
  '> Passing this script with `0` errors is **Gate 1 only** — it does **not** verify translation meaning, speaker accuracy, tone, or glossary consistency. Every language still requires **Gate 2 (full chapter-by-chapter semantic review)** documented in [TRANSLATION_QA_MASTER_PLAN.md](../TRANSLATION_QA_MASTER_PLAN.md).',
  '',
  '## Summary Table (Sorted by Automated Severity)',
  '',
  '| Lang | V Crit | I Crit | V Dup | V Script | I Script | V Latin | I Latin | V Rev | I Rev | Gate 1 |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|',
];

for (const r of ranked) {
  const gate1Pass =
    r.versesCritical === 0 &&
    r.insightsCritical === 0 &&
    r.versesDuplicate === 0 &&
    r.versesScript === 0 &&
    r.insightsScript === 0 &&
    r.versesLatin === 0 &&
    r.insightsLatin === 0;
  lines.push(
    `| \`${r.lang}\` | ${r.versesCritical} | ${r.insightsCritical} | ${r.versesDuplicate} | ${r.versesScript} | ${r.insightsScript} | ${r.versesLatin} | ${r.insightsLatin} | ${r.versesReview} | ${r.insightsReview} | ${gate1Pass ? 'PASS*' : 'FAIL'} |`
  );
}

lines.push(
  '',
  '*`PASS*` means 0 automated hard errors (still requires Gate 2 semantic & glossary review; check `V Rev` / `I Rev` hints such as `ko_hanja_or_cjk`, `en_word_leak`, and length ratios).*',
  '',
  '## Legend',
  '- **V / I Crit**: Missing ID, empty, non-string, `[object Object]`, `\\uFFFD`, `???`, `{{`/`}}`, `undefined`/`NaN`, LLM preambles, `||1-1||` verse markers, identical to English.',
  '- **V Dup**: Verse entries whose exact text duplicates another verse ID in the same language.',
  '- **V / I Script**: Cross-script contamination (CJK outside `zh-CN`/`ja`/`ko`, Kana outside `ja`, Hangul outside `ko`, Cyrillic outside `ru`, Arabic in any, Devanagari outside `hi`/`sa`/`mr`, wrong Indic script, stray `।`/`॥` outside `bn`/`or`/`pa`).',
  '- **V / I Latin**: Non-allowlisted Latin/IAST characters in the 12 non-Latin languages (including single-letter `O`).',
  '- **V / I Rev**: Review hints — Korean CJK/Hanja characters (`ko_hanja_or_cjk`), unambiguous English words in Latin-script languages (`en_word_leak`), and verse/explanation length-ratio outliers.',
  '',
  '## Detailed Issue Lists',
  'Per-language JSON files with every flagged verse/insight ID, per-chapter counts (`byChapter`), duplicate groups, and top Latin tokens are saved under `docs/translation-reports/qa-details/<lang>.json`.',
  ''
);

const md = lines.join('\n');
if (writeReport && requestedLangs.length === 0) {
  fs.writeFileSync(path.join(reportsDir, 'qa-summary.md'), md, 'utf8');
}
console.log(md);

const hasHardFail = results.some(
  (r) =>
    r.versesCritical > 0 ||
    r.insightsCritical > 0 ||
    r.versesDuplicate > 0 ||
    r.versesScript > 0 ||
    r.insightsScript > 0 ||
    r.versesLatin > 0 ||
    r.insightsLatin > 0
);
if (args.includes('--strict') && hasHardFail) process.exit(1);
