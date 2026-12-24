import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sourcePath = path.join(rootDir, 'src', 'data', 'gita-complete.json');
const metaOutPath = path.join(rootDir, 'src', 'data', 'chapters.json');
const publicDataDir = path.join(rootDir, 'public', 'data');

const raw = fs.readFileSync(sourcePath, 'utf8');
const data = JSON.parse(raw);

fs.mkdirSync(publicDataDir, { recursive: true });

// Lightweight chapter + verse index metadata (imported synchronously at boot)
const chapterVerseCounts = {};
const verseIndex = data.verses.map((v) => {
  chapterVerseCounts[v.chapter] = (chapterVerseCounts[v.chapter] || 0) + 1;
  return {
    id: v.id,
    chapter: v.chapter,
    verse: v.verse,
    speaker: v.speaker,
    tag: v.tag,
  };
});

const chaptersMeta = {
  source: data.source,
  totalVerses: data.verses.length,
  chapters: data.chapters.map((c) => ({
    ...c,
    actualVersesCount: chapterVerseCounts[c.number] || c.versesCount,
  })),
  verseIndex,
};

fs.writeFileSync(metaOutPath, JSON.stringify(chaptersMeta));

// Per-language verse text maps
const langs = ['en', 'hi', 'sa'];
const writtenFiles = [metaOutPath];

for (const lang of langs) {
  const map = {};
  for (const v of data.verses) {
    if (v.text && v.text[lang] != null) {
      map[v.id] = v.text[lang];
    }
  }
  const outPath = path.join(publicDataDir, `verses-${lang}.json`);
  fs.writeFileSync(outPath, JSON.stringify(map));
  writtenFiles.push(outPath);
}

// Per-language insight maps (loaded lazily when InsightSheet opens or on idle)
const insightsEn = {};
const insightsHi = {};

for (const v of data.verses) {
  if (!v.insight) continue;
  insightsEn[v.id] = {
    transliteration: v.insight.transliteration || '',
    explanation: v.insight.explanation || '',
    genzTake: v.insight.genzTake || '',
  };
  if (v.insight.explanationHi) {
    insightsHi[v.id] = {
      explanationHi: v.insight.explanationHi,
    };
  }
}

const insightsEnPath = path.join(publicDataDir, 'insights-en.json');
const insightsHiPath = path.join(publicDataDir, 'insights-hi.json');
fs.writeFileSync(insightsEnPath, JSON.stringify(insightsEn));
fs.writeFileSync(insightsHiPath, JSON.stringify(insightsHi));
writtenFiles.push(insightsEnPath, insightsHiPath);

console.log('Split complete:');
for (const filePath of writtenFiles) {
  const sizeKb = (fs.statSync(filePath).size / 1024).toFixed(1);
  console.log(`  ${path.relative(rootDir, filePath)}: ${sizeKb} KB`);
}
