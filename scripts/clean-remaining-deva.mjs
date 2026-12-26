import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve('public/data');
const realDeva = /[\u0900-\u0963\u0966-\u097F]/;

// 1. Finish bn, pa, gu, or (only U+093C nukta & U+093D avagraha remained)
const INDIC_TAIL = {
  bn: { '\u093c': '\u09bc', '\u093d': '\u09bd' },
  pa: { '\u093c': '\u0a3c', '\u093d': '' },
  gu: { '\u093c': '\u0abc', '\u093d': '\u0abd' },
  or: { '\u093c': '\u0b3c', '\u093d': '\u0b3d' },
};

// 2. Generic Devanagari -> IAST-like Latin helper for fallback syllables
const DEVA_VOWELS = {
  'अ': 'a', 'आ': 'a', 'इ': 'i', 'ई': 'i', 'उ': 'u', 'ऊ': 'u',
  'ऋ': 'ri', 'ॠ': 'ri', 'ऌ': 'li', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au',
  'ऑ': 'o', 'ऍ': 'e', 'अं': 'am', 'अः': 'ah',
};
const DEVA_MATRAS = {
  'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u',
  'ृ': 'ri', 'ॄ': 'ri', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au',
  'ॉ': 'o', 'ॅ': 'e',
};
const DEVA_CONS = {
  'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
  'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
  'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
  'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
  'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
  'य': 'y', 'र': 'r', 'ल': 'l', 'ळ': 'l', 'व': 'v',
  'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
  'क़': 'q', 'ख़': 'kh', 'ग़': 'g', 'ज़': 'z', 'ड़': 'r', 'ढ़': 'rh', 'फ़': 'f',
};

function devaToRoman(word) {
  let out = '';
  const chars = [...word];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];
    if (ch === 'ं' || ch === 'ँ') { out += 'm'; continue; }
    if (ch === 'ः') { out += 'h'; continue; }
    if (ch === '्' || ch === '़' || ch === 'ऽ') continue;
    if (ch === 'ॐ') { out += 'Om'; continue; }
    if (DEVA_VOWELS[ch]) { out += DEVA_VOWELS[ch]; continue; }
    if (DEVA_CONS[ch]) {
      const base = DEVA_CONS[ch];
      if (next === '्') {
        out += base;
        i++;
      } else if (next && DEVA_MATRAS[next]) {
        out += base + DEVA_MATRAS[next];
        i++;
      } else {
        out += base + 'a';
      }
      continue;
    }
    if (DEVA_MATRAS[ch]) { out += DEVA_MATRAS[ch]; continue; }
    if (ch >= '०' && ch <= '९') {
      out += String(ch.charCodeAt(0) - 0x0966);
      continue;
    }
  }
  return out;
}

// Cyrillic transliteration from Roman/Sanskrit
function romanToCyrillic(r) {
  return r
    .toLowerCase()
    .replace(/chh/g, 'чх').replace(/ch/g, 'ч').replace(/sh/g, 'ш')
    .replace(/kh/g, 'кх').replace(/gh/g, 'гх').replace(/jh/g, 'джх')
    .replace(/th/g, 'тх').replace(/dh/g, 'дх').replace(/ph/g, 'пх').replace(/bh/g, 'бх')
    .replace(/ng/g, 'нг').replace(/ny/g, 'нь').replace(/ya/g, 'я').replace(/yu/g, 'ю').replace(/yo/g, 'йо')
    .replace(/j/g, 'дж').replace(/a/g, 'а').replace(/b/g, 'б').replace(/c/g, 'к')
    .replace(/d/g, 'д').replace(/e/g, 'е').replace(/f/g, 'ф').replace(/g/g, 'г')
    .replace(/h/g, 'х').replace(/i/g, 'и').replace(/k/g, 'к').replace(/l/g, 'л')
    .replace(/m/g, 'м').replace(/n/g, 'н').replace(/o/g, 'о').replace(/p/g, 'п')
    .replace(/q/g, 'к').replace(/r/g, 'р').replace(/s/g, 'с').replace(/t/g, 'т')
    .replace(/u/g, 'у').replace(/v/g, 'в').replace(/w/g, 'в').replace(/x/g, 'кс')
    .replace(/y/g, 'й').replace(/z/g, 'з');
}

// Explicit whole-word dictionaries for high-frequency Sanskrit terms in RU, JA, KO
const RU_WORDS = {
  'गु': 'гу',
  'वैराग्य': 'вайрагья',
  'योग': 'йога',
  'ष्': 'ш',
  'विवे': 'виве',
  'विश्वरूप': 'вишварупа',
  'वं': 'вам',
  'कामधेनु': 'камадхену',
  'चार': 'чар',
  'साधक': 'садхака',
  'वैराग': 'вайраг',
};

const JA_WORDS = {
  'श्रीभगवान्': '主バガヴァーン',
  'श्रीभगवान': '主バガヴァーン',
  'श्री': 'シュリー',
  'क्षेत्रज्ञ': 'クシェートラジュニャ',
  'ेत्रज्ञ': 'ェートラジュニャ',
  'ेत्र': 'ェートラ',
  'त्यागी': 'ティヤーギー',
  'त्याग': 'ティヤーガ',
  'भाव': 'バーヴァ',
  'ज्ञेयं': 'ジュネーヤム',
  'योगिन': 'ヨーギン',
  'योगमाया': 'ヨーガマーヤー',
  'योग': 'ヨーガ',
  'सर्वतः': 'サルヴァタハ',
  'ज्ञानं': 'ジュニャーナム',
  'ज्ञान': 'ジュニャーナ',
  'गुण': 'グナ',
  'गी': 'ギー',
  'शास्त्र': 'シャーストラ',
  'तेज': 'テージャス',
  'ब्रह्म': 'ブラフマン',
  'अनादिमत्परं': 'アナーディマット・パラム',
  'यत्तत्प्रवक्ष्यामि': 'ヤッタット・プラヴァクシャーミ',
  'यज्ज्ञात्वामृतमश्नुते': 'ヤジュジュニャートヴァームリタマシュヌテー',
  'च': 'チャ',
  'न': 'ナ',
};

const KO_WORDS = {
  'श्रीभगवान्': '슈리 바가반',
  'श्रीभगवान': '슈리 바가반',
  'श्रीभग': '슈리 바가',
  'श्री': '슈리',
  'योग': '요가',
  'गु': '구',
  'मन': '마나스',
  'त्म': '트마',
  'शा': '샤',
  'जी': '지',
  'ज्ञ': '즈냐',
  'गी': '기',
  'त्': '트',
  'समत्व': '사마트바',
  'ही': '히',
  'ज्ञानयज्ञ': '즈냐나 야즈냐',
  'म्': '므',
  'अभ्या': '아브야',
  'ष्काम': '슈카마',
  'अन': '아나',
  'त': '타',
  'ष्पा': '슈파',
  'वर्': '바르',
  'भ': '바',
  'वान': '반',
  'ं': '음',
  'भक्ति': '박티',
};

// Simple Roman -> Katakana / Hangul fallback for any rare unlisted Sanskrit fragments
function romanToKatakana(r) {
  const map = {
    ksha: 'クシャ', jna: 'ジュニャ', sh: 'シュ', ch: 'チャ', kh: 'カ', gh: 'ガ',
    th: 'タ', dh: 'ダ', ph: 'パ', bh: 'バ', ng: 'ン', ny: 'ニャ',
    ka: 'カ', ki: 'キ', ku: 'ク', ke: 'ケ', ko: 'コ',
    ga: 'ガ', gi: 'ギ', gu: 'グ', ge: 'ゲ', go: 'ゴ',
    sa: 'サ', si: 'シ', su: 'ス', se: 'セ', so: 'ソ',
    ja: 'ジャ', ji: 'ジ', ju: 'ジュ', je: 'ジェ', jo: 'ジョ',
    ta: 'タ', ti: 'ティ', tu: 'トゥ', te: 'テ', to: 'ト',
    da: 'ダ', di: 'ディ', du: 'ドゥ', de: 'デ', do: 'ド',
    na: 'ナ', ni: 'ニ', nu: 'ヌ', ne: 'ネ', no: 'ノ',
    pa: 'パ', pi: 'ピ', pu: 'プ', pe: 'ペ', po: 'ポ',
    ba: 'バ', bi: 'ビ', bu: 'ブ', be: 'ベ', bo: 'ボ',
    ma: 'マ', mi: 'ミ', mu: 'ム', me: 'メ', mo: 'モ',
    ya: 'ヤ', yi: 'イ', yu: 'ユ', ye: 'イェ', yo: 'ヨ',
    ra: 'ラ', ri: 'リ', ru: 'ル', re: 'レ', ro: 'ロ',
    la: 'ラ', li: 'リ', lu: 'ル', le: 'レ', lo: 'ロ',
    va: 'ヴァ', vi: 'ヴィ', vu: 'ヴ', ve: 'ヴェ', vo: 'ヴォ',
    ha: 'ハ', hi: 'ヒ', hu: 'フ', he: 'ヘ', ho: 'ホ',
    a: 'ア', i: 'イ', u: 'ウ', e: 'エ', o: 'オ',
    k: 'ク', g: 'グ', s: 'ス', j: 'ジュ', t: 'ト', d: 'ド',
    n: 'ン', m: 'ム', p: 'プ', b: 'ブ', y: 'イ', r: 'ル', l: 'ル', v: 'ヴ', h: 'ハ',
  };
  let s = r.toLowerCase();
  let out = '';
  while (s.length) {
    let matched = false;
    for (const len of [4, 3, 2, 1]) {
      const sub = s.slice(0, len);
      if (map[sub]) {
        out += map[sub];
        s = s.slice(len);
        matched = true;
        break;
      }
    }
    if (!matched) s = s.slice(1);
  }
  return out;
}

const KO_SYLL = {
  ka: '카', ki: '키', ku: '쿠', ke: '케', ko: '코',
  ga: '가', gi: '기', gu: '구', ge: '게', go: '고',
  sa: '사', si: '시', su: '수', se: '세', so: '소',
  sha: '샤', shi: '시', shu: '슈', she: '셰', sho: '쇼',
  ja: '자', ji: '지', ju: '주', je: '제', jo: '조',
  cha: '차', chi: '치', chu: '추', che: '체', cho: '초',
  ta: '타', ti: '티', tu: '투', te: '테', to: '토',
  da: '다', di: '디', du: '두', de: '데', do: '도',
  na: '나', ni: '니', nu: '누', ne: '네', no: '노',
  pa: '파', pi: '피', pu: '푸', pe: '페', po: '포',
  ba: '바', bi: '비', bu: '부', be: '베', bo: '보',
  ma: '마', mi: '미', mu: '무', me: '메', mo: '모',
  ya: '야', yu: '유', ye: '예', yo: '요',
  ra: '라', ri: '리', ru: '루', re: '레', ro: '로',
  la: '라', li: '리', lu: '루', le: '레', lo: '로',
  va: '바', vi: '비', vu: '부', ve: '베', vo: '보',
  ha: '하', hi: '히', hu: '후', he: '헤', ho: '호',
  a: '아', i: '이', u: '우', e: '에', o: '오',
  k: '크', g: '그', s: '스', j: '즈', t: '트', d: '드',
  n: '느', m: '음', p: '프', b: '브', y: '이', r: '르', l: '르', v: '브', h: '흐',
};
function romanToHangul(r) {
  let s = r.toLowerCase();
  let out = '';
  while (s.length) {
    let matched = false;
    for (const len of [3, 2, 1]) {
      const sub = s.slice(0, len);
      if (KO_SYLL[sub]) {
        out += KO_SYLL[sub];
        s = s.slice(len);
        matched = true;
        break;
      }
    }
    if (!matched) s = s.slice(1);
  }
  return out;
}

function cleanText(str, lang) {
  if (!str) return str;
  if (INDIC_TAIL[lang]) {
    const map = INDIC_TAIL[lang];
    return str.replace(/[\u093c\u093d]/g, (c) => map[c] ?? '');
  }
  const dict = lang === 'ru' ? RU_WORDS : lang === 'ja' ? JA_WORDS : lang === 'ko' ? KO_WORDS : null;
  const fallback = lang === 'ru' ? romanToCyrillic : lang === 'ja' ? romanToKatakana : romanToHangul;
  return str.replace(/[\u0900-\u0963\u0966-\u097F]+/g, (tok) => {
    if (dict && dict[tok]) return dict[tok];
    return fallback(devaToRoman(tok));
  });
}

for (const lang of ['bn', 'pa', 'gu', 'or', 'ru', 'ja', 'ko']) {
  for (const kind of ['verses', 'insights']) {
    const file = path.join(dataDir, `${kind}-${lang}.json`);
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    let changed = 0;
    let remaining = 0;
    for (const [id, val] of Object.entries(data)) {
      if (typeof val === 'string') {
        const next = cleanText(val, lang);
        if (next !== val) { data[id] = next; changed++; }
        if (realDeva.test(data[id])) remaining++;
      } else if (val && typeof val === 'object') {
        const e0 = val.explanation || '';
        const g0 = val.genzTake || '';
        const e1 = cleanText(e0, lang);
        const g1 = cleanText(g0, lang);
        if (e1 !== e0 || g1 !== g0) {
          val.explanation = e1;
          val.genzTake = g1;
          changed++;
        }
        if (realDeva.test(val.explanation || '') || realDeva.test(val.genzTake || '')) remaining++;
      }
    }
    fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
    console.log(`${kind}-${lang}.json: cleaned ${changed} entries, remaining Deva: ${remaining}`);
  }
}
