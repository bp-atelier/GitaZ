import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const chaptersPath = path.join(rootDir, 'src', 'data', 'chapters.json');
const publicDataDir = path.join(rootDir, 'public', 'data');
const uiStringsPath = path.join(rootDir, 'src', 'data', 'uiStrings.js');
const localizedMetaPath = path.join(rootDir, 'src', 'data', 'localizedMeta.js');

const SCRIPT_RANGES = {
  hi: /[\u0900-\u097F]/,
  sa: /[\u0900-\u097F]/,
  mr: /[\u0900-\u097F]/,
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

const NON_LATIN_LANGS = new Set([
  'bn', 'pa', 'gu', 'ta', 'te', 'kn', 'or', 'ml',
  'zh-CN', 'ja', 'ko', 'ru',
]);
const DANDA_ALLOWED = new Set(['hi', 'sa', 'mr', 'bn', 'or', 'pa']);
const INDIC_SCRIPTS = {
  deva: /[\u0900-\u0963\u0966-\u097F]/,
  bn: /[\u0980-\u09FF]/,
  pa: /[\u0A00-\u0A7F]/,
  gu: /[\u0A80-\u0AFF]/,
  or: /[\u0B00-\u0B7F]/,
  ta: /[\u0B80-\u0BFF]/,
  te: /[\u0C00-\u0C7F]/,
  kn: /[\u0C80-\u0CFF]/,
  ml: /[\u0D00-\u0D7F]/,
};
const ALLOW_LATIN = new Set([
  'gitaz', 'upi', 'id', 'ok', 'dna', 'rna', 'tv', 'ai', 'wi-fi', 'wifi',
  'gps', 'ceo', 'dm', 'irl', 'pov', 'fomo', 'vip', 'kpi', 'roi', 'vs', 'etc',
  'url', 'pdf', 'http', 'https',
]);
const LATIN_TOKEN_RE = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:[-'][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g;
const ARTIFACT_RE = /\[object\s+[^\]]*\]|\uFFFD|\?\?\?|\{\{|\}\}|<\||\|>|```|(?<![A-Za-zÀ-ÖØ-öø-ÿĀ-žİı])(?:undefined|NaN)(?![A-Za-zÀ-ÖØ-öø-ÿĀ-žİı])|\|\|\s*\d+\s*[-.:]\s*\d+\s*\|\|/;
const PREAMBLE_RE = /^(?:Here is|Here's|Sure,|Certainly,|Translation:|Note:|Output:|Explanation:|Modern Take:)/i;

function hasForeignScript(lang, text) {
  for (const [code, re] of Object.entries(INDIC_SCRIPTS)) {
    if (code === 'deva' && (lang === 'hi' || lang === 'sa' || lang === 'mr')) continue;
    if (code === lang) continue;
    if (re.test(text)) return `foreign_${code}`;
  }
  if (!DANDA_ALLOWED.has(lang) && /[\u0964\u0965]/.test(text)) return 'stray_danda';
  if (lang !== 'zh-CN' && lang !== 'ja' && lang !== 'ko' && /[\u4E00-\u9FFF\u3400-\u4DBF]/.test(text)) return 'foreign_cjk';
  if (lang !== 'ja' && /[\u3040-\u30FF\u31F0-\u31FF]/.test(text)) return 'foreign_kana';
  if (lang !== 'ko' && /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/.test(text)) return 'foreign_hangul';
  if (lang !== 'ru' && /[\u0400-\u04FF]/.test(text)) return 'foreign_cyrillic';
  if (/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text)) return 'foreign_arabic';
  return null;
}

function findLatinLeak(text) {
  const hits = text.match(LATIN_TOKEN_RE);
  if (!hits) return null;
  return hits.find((t) => !ALLOW_LATIN.has(t.toLowerCase())) || null;
}

const rawArgs = process.argv.slice(2);
const strictMode = rawArgs.includes('--strict');
const args = rawArgs.filter((a) => a !== '--strict');
if (args.length === 0) {
  console.error('Usage: node scripts/validate-lang.mjs <lang-code> [lang-code...] | --all [--strict]');
  process.exit(1);
}

const chaptersMeta = JSON.parse(fs.readFileSync(chaptersPath, 'utf8'));
const expectedIds = chaptersMeta.verseIndex.map((v) => v.id);
const enVerses = JSON.parse(
  fs.readFileSync(path.join(publicDataDir, 'verses-en.json'), 'utf8')
);

const { UI_STRINGS } = await import(pathToFileURL(uiStringsPath).href);
const enStrings = UI_STRINGS.en;
const { LOCALIZED_META } = await import(pathToFileURL(localizedMetaPath).href);
const expectedTags = [...new Set(chaptersMeta.verseIndex.map((v) => v.tag))];

function collectKeyPaths(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) {
      keys.push({ path: full, type: 'array', length: v.length });
    } else if (v && typeof v === 'object') {
      keys.push(...collectKeyPaths(v, full));
    } else {
      keys.push({ path: full, type: typeof v });
    }
  }
  return keys;
}

function getAtPath(obj, keyPath) {
  return keyPath.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
}

const expectedUiKeys = collectKeyPaths(enStrings);

function resolveTargetLangs() {
  if (args.includes('--all')) {
    const files = fs.readdirSync(publicDataDir);
    const langs = files
      .filter((f) => /^verses-.+\.json$/.test(f))
      .map((f) => f.replace(/^verses-/, '').replace(/\.json$/, ''));
    return [...new Set([...langs, ...Object.keys(UI_STRINGS)])].sort();
  }
  return args;
}

let hasAnyFailure = false;

for (const lang of resolveTargetLangs()) {
  const errors = [];
  const warnings = [];

  // 1. Validate verses-<lang>.json
  const versesFile = path.join(publicDataDir, `verses-${lang}.json`);
  if (!fs.existsSync(versesFile)) {
    errors.push(`Missing file: public/data/verses-${lang}.json`);
  } else {
    let data = null;
    try {
      data = JSON.parse(fs.readFileSync(versesFile, 'utf8'));
    } catch (err) {
      errors.push(`Invalid JSON in verses-${lang}.json: ${err.message}`);
    }

    if (data) {
      const missingIds = [];
      const emptyIds = [];
      const sameAsEnglishIds = [];
      const wrongScriptIds = [];
      const artifactIds = [];
      const foreignScriptIds = [];
      const latinLeakIds = [];
      const seenTexts = new Map();
      const duplicateIds = [];
      const scriptRegex = SCRIPT_RANGES[lang];

      for (const id of expectedIds) {
        const val = data[id];
        if (val == null) {
          missingIds.push(id);
          continue;
        }
        if (typeof val !== 'string') {
          artifactIds.push(`${id}(non-string)`);
          continue;
        }
        const trimmed = val.trim();
        if (!trimmed) {
          emptyIds.push(id);
          continue;
        }
        if (ARTIFACT_RE.test(trimmed) || PREAMBLE_RE.test(trimmed) || /^null$/i.test(trimmed)) {
          artifactIds.push(id);
        }
        if (lang !== 'en' && trimmed === String(enVerses[id] || '').trim()) {
          sameAsEnglishIds.push(id);
        }
        if (scriptRegex && !scriptRegex.test(trimmed)) {
          wrongScriptIds.push(id);
        }
        const foreign = hasForeignScript(lang, trimmed);
        if (foreign) foreignScriptIds.push(`${id}(${foreign})`);
        if (NON_LATIN_LANGS.has(lang) && findLatinLeak(trimmed)) {
          latinLeakIds.push(id);
        }
        if (trimmed.length > 20 && trimmed !== '[object Object]') {
          const norm = trimmed.replace(/\s+/g, ' ');
          if (seenTexts.has(norm)) duplicateIds.push(id);
          else seenTexts.set(norm, id);
        }
      }

      if (missingIds.length > 0) {
        errors.push(`Missing ${missingIds.length} verse IDs (e.g. ${missingIds.slice(0, 5).join(', ')})`);
      }
      if (emptyIds.length > 0) {
        errors.push(`Empty ${emptyIds.length} verse entries (e.g. ${emptyIds.slice(0, 5).join(', ')})`);
      }
      if (artifactIds.length > 0) {
        errors.push(`${artifactIds.length} corrupted/artifact verses (e.g. ${artifactIds.slice(0, 5).join(', ')})`);
      }
      if (duplicateIds.length > 0) {
        errors.push(`${duplicateIds.length} duplicate verse texts (e.g. ${duplicateIds.slice(0, 5).join(', ')})`);
      }
      if (foreignScriptIds.length > 0) {
        errors.push(`${foreignScriptIds.length} verses with cross-script leaks (e.g. ${foreignScriptIds.slice(0, 5).join(', ')})`);
      }
      if (latinLeakIds.length > 0) {
        const msg = `${latinLeakIds.length} verses with untranslated Latin/IAST text (e.g. ${latinLeakIds.slice(0, 5).join(', ')})`;
        if (strictMode) errors.push(msg);
        else warnings.push(msg);
      }
      if (sameAsEnglishIds.length > 0) {
        warnings.push(`${sameAsEnglishIds.length} verses identical to English (e.g. ${sameAsEnglishIds.slice(0, 5).join(', ')})`);
      }
      if (wrongScriptIds.length > 0) {
        warnings.push(`${wrongScriptIds.length} verses missing expected script chars (e.g. ${wrongScriptIds.slice(0, 5).join(', ')})`);
      }
    }
  }

  // 2. Validate uiStrings parity
  const langStrings = UI_STRINGS[lang];
  if (!langStrings) {
    errors.push(`Missing UI_STRINGS.${lang} in src/data/uiStrings.js`);
  } else {
    const missingUi = [];
    const emptyUi = [];
    const arrayMismatch = [];

    for (const entry of expectedUiKeys) {
      const val = getAtPath(langStrings, entry.path);
      if (val === undefined) {
        missingUi.push(entry.path);
      } else if (entry.type === 'array') {
        if (!Array.isArray(val) || val.length !== entry.length) {
          arrayMismatch.push(`${entry.path} (expected ${entry.length}, got ${Array.isArray(val) ? val.length : 'non-array'})`);
        }
      } else if (typeof val === 'string' && !val.trim()) {
        emptyUi.push(entry.path);
      }
    }

    if (missingUi.length > 0) {
      errors.push(`Missing ${missingUi.length} uiStrings keys (e.g. ${missingUi.slice(0, 5).join(', ')})`);
    }
    if (emptyUi.length > 0) {
      errors.push(`Empty ${emptyUi.length} uiStrings values (e.g. ${emptyUi.slice(0, 5).join(', ')})`);
    }
    if (arrayMismatch.length > 0) {
      errors.push(`Array mismatch in uiStrings: ${arrayMismatch.join(', ')}`);
    }
  }

  // 3. Validate insights-<lang>.json (required for all non-English languages, including sa)
  const insightsFile = path.join(publicDataDir, `insights-${lang}.json`);
  if (lang !== 'en') {
    if (!fs.existsSync(insightsFile)) {
      errors.push(`Missing file: public/data/insights-${lang}.json (Deeper Meaning & Modern Take must be localized)`);
    } else {
      try {
        const ins = JSON.parse(fs.readFileSync(insightsFile, 'utf8'));
        const missingIns = [];
        const emptyIns = [];
        const emptyGenz = [];
        const scriptRegex = SCRIPT_RANGES[lang];
        const wrongScriptIns = [];
        const artifactIns = [];
        const foreignScriptIns = [];
        const latinLeakIns = [];
        for (const id of expectedIds) {
          const entry = ins[id];
          if (!entry) {
            missingIns.push(id);
            continue;
          }
          const explanation = String(
            entry.explanation || (lang === 'hi' ? entry.explanationHi : '') || ''
          ).trim();
          if (!explanation) {
            emptyIns.push(id);
          } else {
            if (scriptRegex && !scriptRegex.test(explanation)) wrongScriptIns.push(id);
            if (ARTIFACT_RE.test(explanation) || PREAMBLE_RE.test(explanation)) artifactIns.push(`${id}.exp`);
            const foreign = hasForeignScript(lang, explanation);
            if (foreign) foreignScriptIns.push(`${id}.exp(${foreign})`);
            if (NON_LATIN_LANGS.has(lang) && findLatinLeak(explanation)) latinLeakIns.push(`${id}.exp`);
          }
          const genzTake = String(entry.genzTake || '').trim();
          if (!genzTake) {
            emptyGenz.push(id);
          } else {
            if (scriptRegex && !scriptRegex.test(genzTake)) wrongScriptIns.push(id);
            if (ARTIFACT_RE.test(genzTake) || PREAMBLE_RE.test(genzTake)) artifactIns.push(`${id}.take`);
            const foreign = hasForeignScript(lang, genzTake);
            if (foreign) foreignScriptIns.push(`${id}.take(${foreign})`);
            if (NON_LATIN_LANGS.has(lang) && findLatinLeak(genzTake)) latinLeakIns.push(`${id}.take`);
          }
        }
        if (missingIns.length > 0) {
          errors.push(`insights-${lang}.json missing ${missingIns.length} verse IDs (e.g. ${missingIns.slice(0, 5).join(', ')})`);
        }
        if (emptyIns.length > 0) {
          errors.push(`insights-${lang}.json has ${emptyIns.length} empty explanation entries (e.g. ${emptyIns.slice(0, 5).join(', ')})`);
        }
        if (emptyGenz.length > 0) {
          errors.push(`insights-${lang}.json has ${emptyGenz.length} empty genzTake entries (e.g. ${emptyGenz.slice(0, 5).join(', ')})`);
        }
        if (artifactIns.length > 0) {
          errors.push(`insights-${lang}.json has ${artifactIns.length} corrupted/artifact entries (e.g. ${artifactIns.slice(0, 5).join(', ')})`);
        }
        if (foreignScriptIns.length > 0) {
          errors.push(`insights-${lang}.json has ${foreignScriptIns.length} cross-script leaks (e.g. ${foreignScriptIns.slice(0, 5).join(', ')})`);
        }
        if (latinLeakIns.length > 0) {
          const msg = `insights-${lang}.json has ${latinLeakIns.length} untranslated Latin/IAST entries (e.g. ${latinLeakIns.slice(0, 5).join(', ')})`;
          if (strictMode) errors.push(msg);
          else warnings.push(msg);
        }
        if (wrongScriptIns.length > 0) {
          warnings.push(`insights-${lang}.json has ${wrongScriptIns.length} entries missing expected script chars (e.g. ${wrongScriptIns.slice(0, 5).join(', ')})`);
        }
      } catch (err) {
        errors.push(`Invalid JSON in insights-${lang}.json: ${err.message}`);
      }
    }
  } else if (fs.existsSync(insightsFile)) {
    try {
      const ins = JSON.parse(fs.readFileSync(insightsFile, 'utf8'));
      const keys = Object.keys(ins);
      if (keys.length < expectedIds.length) {
        warnings.push(`insights-${lang}.json covers ${keys.length}/${expectedIds.length} verses`);
      }
    } catch (err) {
      errors.push(`Invalid JSON in insights-${lang}.json: ${err.message}`);
    }
  }

  // 4. Validate localizedMeta.js coverage (chapter titles/subtitles & verse theme tags)
  if (lang !== 'en') {
    const meta = LOCALIZED_META[lang];
    if (!meta) {
      errors.push(`Missing LOCALIZED_META.${lang} in src/data/localizedMeta.js`);
    } else {
      const missingChapters = chaptersMeta.chapters
        .filter((c) => !meta.chapters?.[c.number]?.title || !meta.chapters?.[c.number]?.subtitle)
        .map((c) => c.number);
      const missingTags = expectedTags.filter((t) => !meta.tags?.[t]);
      if (missingChapters.length > 0) {
        errors.push(`LOCALIZED_META.${lang}.chapters missing: ${missingChapters.join(', ')}`);
      }
      if (missingTags.length > 0) {
        errors.push(`LOCALIZED_META.${lang}.tags missing ${missingTags.length} tags (e.g. ${missingTags.slice(0, 3).join(', ')})`);
      }
    }
  }

  const status = errors.length === 0 ? 'PASS' : 'FAIL';
  if (errors.length > 0) hasAnyFailure = true;

  console.log(`[${status}] ${lang}`);
  for (const e of errors) console.log(`  ERROR: ${e}`);
  for (const w of warnings) console.log(`  WARN:  ${w}`);
}

process.exit(hasAnyFailure ? 1 : 0);
