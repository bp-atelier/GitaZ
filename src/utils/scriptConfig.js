/**
 * Script, font, Canvas typography, and speech configuration for all GitaZ languages.
 * Non-Latin/non-Devanagari fonts are injected lazily on demand via ensureScriptFont()
 * so initial boot stays fast and zero tofu glyphs appear.
 */

const LATIN_FONT = "'Cormorant Garamond', Georgia, serif";
const DEVANAGARI_FONT = "'Noto Serif Devanagari', 'Cormorant Garamond', Georgia, serif";

const SCRIPT_PROFILES = {
  latin: {
    scriptClass: '',
    fontFamily: LATIN_FONT,
    googleFontQuery: null,
    canvas: { storySize: 66, postSize: 52, minSize: 32, lineHeightRatio: 1.36 },
  },
  devanagari: {
    scriptClass: 'script-devanagari',
    fontFamily: DEVANAGARI_FONT,
    googleFontQuery: null, // Already loaded in index.html
    canvas: { storySize: 52, postSize: 42, minSize: 28, lineHeightRatio: 1.62 },
  },
  bengali: {
    scriptClass: 'script-bengali',
    fontFamily: "'Noto Serif Bengali', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Bengali:wght@400;500;600',
    canvas: { storySize: 50, postSize: 40, minSize: 28, lineHeightRatio: 1.62 },
  },
  gujarati: {
    scriptClass: 'script-gujarati',
    fontFamily: "'Noto Serif Gujarati', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Gujarati:wght@400;500;600',
    canvas: { storySize: 50, postSize: 40, minSize: 28, lineHeightRatio: 1.62 },
  },
  gurmukhi: {
    scriptClass: 'script-gurmukhi',
    fontFamily: "'Noto Serif Gurmukhi', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Gurmukhi:wght@400;500;600',
    canvas: { storySize: 50, postSize: 40, minSize: 28, lineHeightRatio: 1.62 },
  },
  tamil: {
    scriptClass: 'script-tamil',
    fontFamily: "'Noto Serif Tamil', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Tamil:wght@400;500;600',
    canvas: { storySize: 46, postSize: 38, minSize: 26, lineHeightRatio: 1.66 },
  },
  telugu: {
    scriptClass: 'script-telugu',
    fontFamily: "'Noto Serif Telugu', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Telugu:wght@400;500;600',
    canvas: { storySize: 48, postSize: 38, minSize: 26, lineHeightRatio: 1.66 },
  },
  kannada: {
    scriptClass: 'script-kannada',
    fontFamily: "'Noto Serif Kannada', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Kannada:wght@400;500;600',
    canvas: { storySize: 48, postSize: 38, minSize: 26, lineHeightRatio: 1.66 },
  },
  odia: {
    scriptClass: 'script-odia',
    fontFamily: "'Noto Serif Oriya', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Oriya:wght@400;500;600',
    canvas: { storySize: 48, postSize: 38, minSize: 26, lineHeightRatio: 1.66 },
  },
  malayalam: {
    scriptClass: 'script-malayalam',
    fontFamily: "'Noto Serif Malayalam', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+Malayalam:wght@400;500;600',
    canvas: { storySize: 44, postSize: 36, minSize: 24, lineHeightRatio: 1.7 },
  },
  cjkSc: {
    scriptClass: 'script-cjk-sc',
    fontFamily: "'Noto Serif SC', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+SC:wght@400;500;600',
    canvas: { storySize: 52, postSize: 42, minSize: 28, lineHeightRatio: 1.62 },
  },
  cjkJa: {
    scriptClass: 'script-cjk-ja',
    fontFamily: "'Noto Serif JP', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+JP:wght@400;500;600',
    canvas: { storySize: 48, postSize: 40, minSize: 26, lineHeightRatio: 1.68 },
  },
  cjkKo: {
    scriptClass: 'script-cjk-ko',
    fontFamily: "'Noto Serif KR', 'Cormorant Garamond', Georgia, serif",
    googleFontQuery: 'Noto+Serif+KR:wght@400;500;600',
    canvas: { storySize: 48, postSize: 40, minSize: 26, lineHeightRatio: 1.66 },
  },
  cyrillic: {
    scriptClass: 'script-cyrillic',
    fontFamily: "'Cormorant Garamond', 'Noto Serif', Georgia, serif",
    googleFontQuery: null, // Cormorant Garamond supports Cyrillic
    canvas: { storySize: 60, postSize: 48, minSize: 30, lineHeightRatio: 1.4 },
  },
};

const LANGUAGE_SCRIPT_MAP = {
  en: { profile: 'latin', speechLangs: ['en-in', 'en-gb', 'en-us', 'en'], fallbackLang: 'en-US', rate: 0.94 },
  sa: { profile: 'devanagari', speechLangs: ['sa-in', 'sa', 'hi-in', 'hi'], fallbackLang: 'hi-IN', rate: 0.88 },
  hi: { profile: 'devanagari', speechLangs: ['hi-in', 'hi', 'sa-in', 'sa'], fallbackLang: 'hi-IN', rate: 0.88 },
  mr: { profile: 'devanagari', speechLangs: ['mr-in', 'mr', 'hi-in', 'hi'], fallbackLang: 'mr-IN', rate: 0.88 },
  bn: { profile: 'bengali', speechLangs: ['bn-in', 'bn-bd', 'bn'], fallbackLang: 'bn-IN', rate: 0.88 },
  gu: { profile: 'gujarati', speechLangs: ['gu-in', 'gu', 'hi-in', 'hi'], fallbackLang: 'gu-IN', rate: 0.88 },
  pa: { profile: 'gurmukhi', speechLangs: ['pa-in', 'pa', 'hi-in', 'hi'], fallbackLang: 'pa-IN', rate: 0.88 },
  ta: { profile: 'tamil', speechLangs: ['ta-in', 'ta'], fallbackLang: 'ta-IN', rate: 0.88 },
  te: { profile: 'telugu', speechLangs: ['te-in', 'te'], fallbackLang: 'te-IN', rate: 0.88 },
  kn: { profile: 'kannada', speechLangs: ['kn-in', 'kn'], fallbackLang: 'kn-IN', rate: 0.88 },
  or: { profile: 'odia', speechLangs: ['or-in', 'or', 'hi-in', 'hi'], fallbackLang: 'or-IN', rate: 0.88 },
  ml: { profile: 'malayalam', speechLangs: ['ml-in', 'ml'], fallbackLang: 'ml-IN', rate: 0.88 },
  'zh-CN': { profile: 'cjkSc', speechLangs: ['zh-cn', 'zh-hans', 'zh'], fallbackLang: 'zh-CN', rate: 0.92 },
  ja: { profile: 'cjkJa', speechLangs: ['ja-jp', 'ja'], fallbackLang: 'ja-JP', rate: 0.92 },
  ko: { profile: 'cjkKo', speechLangs: ['ko-kr', 'ko'], fallbackLang: 'ko-KR', rate: 0.92 },
  ru: { profile: 'cyrillic', speechLangs: ['ru-ru', 'ru'], fallbackLang: 'ru-RU', rate: 0.94 },
  es: { profile: 'latin', speechLangs: ['es-es', 'es-mx', 'es'], fallbackLang: 'es-ES', rate: 0.94 },
  fr: { profile: 'latin', speechLangs: ['fr-fr', 'fr'], fallbackLang: 'fr-FR', rate: 0.94 },
  de: { profile: 'latin', speechLangs: ['de-de', 'de'], fallbackLang: 'de-DE', rate: 0.94 },
  'pt-BR': { profile: 'latin', speechLangs: ['pt-br', 'pt'], fallbackLang: 'pt-BR', rate: 0.94 },
  it: { profile: 'latin', speechLangs: ['it-it', 'it'], fallbackLang: 'it-IT', rate: 0.94 },
  nl: { profile: 'latin', speechLangs: ['nl-nl', 'nl'], fallbackLang: 'nl-NL', rate: 0.94 },
  pl: { profile: 'latin', speechLangs: ['pl-pl', 'pl'], fallbackLang: 'pl-PL', rate: 0.94 },
  tr: { profile: 'latin', speechLangs: ['tr-tr', 'tr'], fallbackLang: 'tr-TR', rate: 0.94 },
};

const loadedFontIds = new Set();

export function getScriptConfig(language = 'en') {
  const entry = LANGUAGE_SCRIPT_MAP[language] || LANGUAGE_SCRIPT_MAP.en;
  const profile = SCRIPT_PROFILES[entry.profile] || SCRIPT_PROFILES.latin;
  return {
    ...profile,
    profileName: entry.profile,
    speechLangs: entry.speechLangs,
    fallbackLang: entry.fallbackLang,
    speechRate: entry.rate,
    isCjk: entry.profile.startsWith('cjk'),
  };
}

/**
 * Dynamically injects a Google Font stylesheet for scripts not preloaded in index.html.
 */
export function ensureScriptFont(language = 'en') {
  if (typeof document === 'undefined') return Promise.resolve();
  const config = getScriptConfig(language);
  if (!config.googleFontQuery) return Promise.resolve();

  const linkId = `gitaz-font-${config.profileName}`;
  if (loadedFontIds.has(linkId) || document.getElementById(linkId)) {
    return document.fonts?.ready || Promise.resolve();
  }

  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${config.googleFontQuery}&display=swap`;
    link.onload = () => {
      loadedFontIds.add(linkId);
      if (document.fonts?.ready) {
        document.fonts.ready.then(resolve, resolve);
      } else {
        resolve();
      }
    };
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}
