import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve('public/data');

// Standard ISCII block offsets from Devanagari (U+0900)
const OFFSETS = {
  bn: 0x0080, // Bengali U+0980
  pa: 0x0100, // Gurmukhi U+0A00
  gu: 0x0180, // Gujarati U+0A80
  or: 0x0200, // Odia U+0B00
  te: 0x0300, // Telugu U+0C00
  kn: 0x0380, // Kannada U+0C80
  ml: 0x0400, // Malayalam U+0D00
};

// Special per-language overrides for Devanagari slots that are unassigned or differ
const OVERRIDES = {
  bn: {
    0x0904: 'এ',
    0x090d: 'এ',
    0x090e: 'এ',
    0x0911: 'ও',
    0x0912: 'ও',
    0x0929: 'ন',
    0x0931: 'র',
    0x0933: 'ল',
    0x0934: 'ল',
    0x0935: 'ব', // Bengali merges v -> b
    0x0945: 'ে',
    0x0946: 'ে',
    0x0949: 'ো',
    0x094a: 'ো',
    0x0950: 'ওঁ',
    0x0958: 'ক',
    0x0959: 'খ',
    0x095a: 'গ',
    0x095b: 'জ',
    0x095c: 'ড়',
    0x095d: 'ঢ়',
    0x095e: 'ফ',
    0x095f: 'য়',
  },
  pa: {
    0x0901: 'ਂ',
    0x0903: 'ਃ',
    0x0904: 'ਅ',
    0x090b: 'ਰਿ',
    0x090c: 'ਲਿ',
    0x090d: 'ਏ',
    0x090e: 'ਏ',
    0x0911: 'ਓ',
    0x0912: 'ਓ',
    0x0929: 'ਨ',
    0x0931: 'ਰ',
    0x0933: 'ਲ਼',
    0x0934: 'ਲ਼',
    0x0937: 'ਸ਼', // ssa -> sha
    0x093d: '',
    0x0943: '੍ਰਿ', // vocalic r matra
    0x0944: '੍ਰੀ',
    0x0945: 'ੇ',
    0x0946: 'ੇ',
    0x0949: 'ੋ',
    0x094a: 'ੋ',
    0x0950: 'ਓਂ',
    0x0960: 'ਰੀ',
    0x0961: 'ਲੀ',
    0x0962: 'ਿ',
    0x0963: 'ੀ',
  },
  gu: {
    0x0904: 'અ',
    0x090e: 'એ',
    0x0912: 'ઓ',
    0x0929: 'ન',
    0x0931: 'ર',
    0x0934: 'ળ',
    0x0946: 'ે',
    0x094a: 'ો',
  },
  or: {
    0x0904: 'ଅ',
    0x090d: 'ଏ',
    0x090e: 'ଏ',
    0x0911: 'ଓ',
    0x0912: 'ଓ',
    0x0929: 'ନ',
    0x0931: 'ର',
    0x0934: 'ଳ',
    0x0935: 'ବ',
    0x0945: 'େ',
    0x0946: 'େ',
    0x0949: 'ୋ',
    0x094a: 'ୋ',
    0x0950: 'ଓଁ',
  },
  te: {
    0x0904: 'అ',
    0x090d: 'ఎ',
    0x0911: 'ఒ',
    0x0929: 'న',
    0x0934: 'ళ',
    0x093d: '',
    0x0945: 'ె',
    0x0949: 'ొ',
    0x0950: 'ఓం',
  },
  kn: {
    0x0904: 'ಅ',
    0x090d: 'ಎ',
    0x0911: 'ಒ',
    0x0929: 'ನ',
    0x0934: 'ಳ',
    0x093d: '',
    0x0945: 'ೆ',
    0x0949: 'ೊ',
    0x0950: 'ಓಂ',
  },
  ml: {
    0x0901: 'ം',
    0x0904: 'അ',
    0x090d: 'എ',
    0x0911: 'ഒ',
    0x0929: 'ന',
    0x0934: 'ള',
    0x093d: '',
    0x0945: 'െ',
    0x0949: 'ൊ',
    0x0950: 'ഓം',
  },
};

// Tamil mapping (Tamil script has fewer consonant glyphs than Devanagari)
const TA_MAP = {
  0x0901: 'ம்', 0x0902: 'ம்', 0x0903: 'ஃ', 0x0904: 'அ',
  0x0905: 'அ', 0x0906: 'ஆ', 0x0907: 'இ', 0x0908: 'ஈ',
  0x0909: 'உ', 0x090a: 'ஊ', 0x090b: 'ரு', 0x090c: 'லு',
  0x090d: 'எ', 0x090e: 'எ', 0x090f: 'ஏ', 0x0910: 'ஐ',
  0x0911: 'ஒ', 0x0912: 'ஒ', 0x0913: 'ஓ', 0x0914: 'ஔ',
  0x0915: 'க', 0x0916: 'க', 0x0917: 'க', 0x0918: 'க', 0x0919: 'ங',
  0x091a: 'ச', 0x091b: 'ச', 0x091c: 'ஜ', 0x091d: 'ஜ', 0x091e: 'ஞ',
  0x091f: 'ட', 0x0920: 'ட', 0x0921: 'ட', 0x0922: 'ட', 0x0923: 'ண',
  0x0924: 'த', 0x0925: 'த', 0x0926: 'த', 0x0927: 'த', 0x0928: 'ந', 0x0929: 'ன',
  0x092a: 'ப', 0x092b: 'ப', 0x092c: 'ப', 0x092d: 'ப', 0x092e: 'ம',
  0x092f: 'ய', 0x0930: 'ர', 0x0931: 'ற', 0x0932: 'ல', 0x0933: 'ள', 0x0934: 'ழ',
  0x0935: 'வ', 0x0936: 'ஶ', 0x0937: 'ஷ', 0x0938: 'ஸ', 0x0939: 'ஹ',
  0x093c: '', 0x093d: '',
  0x093e: 'ா', 0x093f: 'ி', 0x0940: 'ீ', 0x0941: 'ு', 0x0942: 'ூ',
  0x0943: '்ரு', 0x0944: '்ரூ', 0x0945: 'ெ', 0x0946: 'ெ', 0x0947: 'ே', 0x0948: 'ை',
  0x0949: 'ொ', 0x094a: 'ொ', 0x094b: 'ோ', 0x094c: 'ௌ', 0x094d: '்',
  0x0950: 'ஓம்',
  0x0966: '0', 0x0967: '1', 0x0968: '2', 0x0969: '3', 0x096a: '4',
  0x096b: '5', 0x096c: '6', 0x096d: '7', 0x096e: '8', 0x096f: '9',
};

function convertDevaTo(str, lang) {
  if (!str) return str;
  return str.replace(/[\u0900-\u0963\u0966-\u097F]/g, (ch) => {
    const cp = ch.charCodeAt(0);
    if (lang === 'ta') {
      return Object.prototype.hasOwnProperty.call(TA_MAP, cp) ? TA_MAP[cp] : ch;
    }
    const ov = OVERRIDES[lang];
    if (ov && Object.prototype.hasOwnProperty.call(ov, cp)) {
      return ov[cp];
    }
    const off = OFFSETS[lang];
    if (!off) return ch;
    if ((cp >= 0x0901 && cp <= 0x0939) || (cp >= 0x093e && cp <= 0x094d) || (cp >= 0x0966 && cp <= 0x096f)) {
      return String.fromCharCode(cp + off);
    }
    return ch;
  });
}

const TARGET_LANGS = ['bn', 'pa', 'gu', 'or', 'ta', 'te', 'kn', 'ml'];
const realDeva = /[\u0900-\u0963\u0966-\u097F]/;

for (const lang of TARGET_LANGS) {
  for (const kind of ['verses', 'insights']) {
    const file = path.join(dataDir, `${kind}-${lang}.json`);
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    let changedEntries = 0;
    let remainingDeva = 0;

    for (const [id, val] of Object.entries(data)) {
      if (typeof val === 'string') {
        const next = convertDevaTo(val, lang);
        if (next !== val) {
          data[id] = next;
          changedEntries++;
        }
        if (realDeva.test(data[id])) remainingDeva++;
      } else if (val && typeof val === 'object') {
        const e0 = val.explanation || '';
        const g0 = val.genzTake || '';
        const e1 = convertDevaTo(e0, lang);
        const g1 = convertDevaTo(g0, lang);
        if (e1 !== e0 || g1 !== g0) {
          val.explanation = e1;
          val.genzTake = g1;
          changedEntries++;
        }
        if (realDeva.test(val.explanation || '') || realDeva.test(val.genzTake || '')) {
          remainingDeva++;
        }
      }
    }

    fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
    console.log(`${kind}-${lang}.json: converted ${changedEntries} entries, remaining Deva: ${remainingDeva}`);
  }
}
