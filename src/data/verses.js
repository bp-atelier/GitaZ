import chaptersMeta from './chapters.json';

/**
 * Lightweight chapter & verse index metadata (18 chapters, 701 verses).
 * Full verse text and insights are split into per-language JSON files under
 * `public/data/` and loaded lazily via `src/data/verseLoader.js`.
 * Source: Vedic Scriptures Open Dataset (vedicscriptures.github.io).
 */
export const LANGUAGES = [
  // Core (always available)
  { code: 'en', short: 'EN', name: 'English', nativeName: 'English', group: 'core', available: true },
  { code: 'sa', short: 'SA', name: 'Sanskrit', nativeName: 'संस्कृतम्', group: 'core', available: true },

  // Indian languages (10 — LTR)
  { code: 'hi', short: 'HI', name: 'Hindi', nativeName: 'हिन्दी', group: 'indian', available: true },
  { code: 'pa', short: 'PA', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', group: 'indian', available: false },
  { code: 'bn', short: 'BN', name: 'Bengali', nativeName: 'বাংলা', group: 'indian', available: false },
  { code: 'mr', short: 'MR', name: 'Marathi', nativeName: 'मराठी', group: 'indian', available: true },
  { code: 'te', short: 'TE', name: 'Telugu', nativeName: 'తెలుగు', group: 'indian', available: false },
  { code: 'ta', short: 'TA', name: 'Tamil', nativeName: 'தமிழ்', group: 'indian', available: false },
  { code: 'gu', short: 'GU', name: 'Gujarati', nativeName: 'ગુજરાતી', group: 'indian', available: false },
  { code: 'kn', short: 'KN', name: 'Kannada', nativeName: 'ಕನ್ನಡ', group: 'indian', available: false },
  { code: 'or', short: 'OR', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', group: 'indian', available: false },
  { code: 'ml', short: 'ML', name: 'Malayalam', nativeName: 'മലയാളം', group: 'indian', available: false },

  // International languages (12 — LTR)
  { code: 'zh-CN', short: 'ZH', name: 'Simplified Chinese', nativeName: '简体中文', group: 'international', available: false },
  { code: 'es', short: 'ES', name: 'Spanish', nativeName: 'Español', group: 'international', available: false },
  { code: 'de', short: 'DE', name: 'German', nativeName: 'Deutsch', group: 'international', available: false },
  { code: 'ja', short: 'JA', name: 'Japanese', nativeName: '日本語', group: 'international', available: false },
  { code: 'fr', short: 'FR', name: 'French', nativeName: 'Français', group: 'international', available: false },
  { code: 'pt-BR', short: 'PT', name: 'Brazilian Portuguese', nativeName: 'Português (BR)', group: 'international', available: false },
  { code: 'ko', short: 'KO', name: 'Korean', nativeName: '한국어', group: 'international', available: false },
  { code: 'ru', short: 'RU', name: 'Russian', nativeName: 'Русский', group: 'international', available: false },
  { code: 'it', short: 'IT', name: 'Italian', nativeName: 'Italiano', group: 'international', available: false },
  { code: 'nl', short: 'NL', name: 'Dutch', nativeName: 'Nederlands', group: 'international', available: false },
  { code: 'pl', short: 'PL', name: 'Polish', nativeName: 'Polski', group: 'international', available: false },
  { code: 'tr', short: 'TR', name: 'Turkish', nativeName: 'Türkçe', group: 'international', available: false },
];

export const DATA_SOURCE = chaptersMeta.source;

const MOOD_PALETTES = {
  amber: {
    name: 'Amber Dusk',
    dark: {
      accent: '#e5a95a',
      accentSoft: 'rgba(229, 169, 90, 0.14)',
      borderStrong: 'rgba(229, 169, 90, 0.36)',
      glowPrimary: 'rgba(229, 169, 90, 0.22)',
      glowSecondary: 'rgba(148, 92, 54, 0.15)',
      tint: 'rgba(14, 11, 10, 0.22)',
    },
    light: {
      accent: '#b46822',
      accentSoft: 'rgba(180, 104, 34, 0.11)',
      borderStrong: 'rgba(180, 104, 34, 0.35)',
      glowPrimary: 'rgba(224, 156, 76, 0.24)',
      glowSecondary: 'rgba(188, 120, 68, 0.14)',
      tint: 'rgba(252, 238, 218, 0.22)',
    },
  },
  terracotta: {
    name: 'Terracotta Ember',
    dark: {
      accent: '#e6845c',
      accentSoft: 'rgba(230, 132, 92, 0.14)',
      borderStrong: 'rgba(230, 132, 92, 0.38)',
      glowPrimary: 'rgba(230, 120, 82, 0.22)',
      glowSecondary: 'rgba(168, 72, 62, 0.16)',
      tint: 'rgba(20, 10, 10, 0.26)',
    },
    light: {
      accent: '#b84c2a',
      accentSoft: 'rgba(184, 76, 42, 0.11)',
      borderStrong: 'rgba(184, 76, 42, 0.34)',
      glowPrimary: 'rgba(228, 128, 92, 0.22)',
      glowSecondary: 'rgba(200, 96, 82, 0.14)',
      tint: 'rgba(252, 228, 218, 0.24)',
    },
  },
  sage: {
    name: 'Sage Dawn',
    dark: {
      accent: '#8dc2a1',
      accentSoft: 'rgba(141, 194, 161, 0.14)',
      borderStrong: 'rgba(141, 194, 161, 0.36)',
      glowPrimary: 'rgba(122, 184, 148, 0.2)',
      glowSecondary: 'rgba(72, 124, 118, 0.16)',
      tint: 'rgba(9, 18, 15, 0.3)',
    },
    light: {
      accent: '#3d7458',
      accentSoft: 'rgba(61, 116, 88, 0.1)',
      borderStrong: 'rgba(61, 116, 88, 0.32)',
      glowPrimary: 'rgba(130, 188, 154, 0.24)',
      glowSecondary: 'rgba(96, 152, 144, 0.14)',
      tint: 'rgba(226, 244, 232, 0.28)',
    },
  },
  indigo: {
    name: 'Indigo Stillness',
    dark: {
      accent: '#9fb4ec',
      accentSoft: 'rgba(159, 180, 236, 0.14)',
      borderStrong: 'rgba(159, 180, 236, 0.38)',
      glowPrimary: 'rgba(132, 156, 224, 0.22)',
      glowSecondary: 'rgba(92, 98, 186, 0.18)',
      tint: 'rgba(10, 12, 26, 0.34)',
    },
    light: {
      accent: '#3f5699',
      accentSoft: 'rgba(63, 86, 153, 0.1)',
      borderStrong: 'rgba(63, 86, 153, 0.32)',
      glowPrimary: 'rgba(138, 160, 226, 0.22)',
      glowSecondary: 'rgba(116, 120, 200, 0.14)',
      tint: 'rgba(228, 234, 250, 0.3)',
    },
  },
  rose: {
    name: 'Rose Lotus',
    dark: {
      accent: '#e5a0b4',
      accentSoft: 'rgba(229, 160, 180, 0.14)',
      borderStrong: 'rgba(229, 160, 180, 0.36)',
      glowPrimary: 'rgba(224, 146, 172, 0.21)',
      glowSecondary: 'rgba(156, 94, 142, 0.17)',
      tint: 'rgba(20, 10, 18, 0.28)',
    },
    light: {
      accent: '#9c4564',
      accentSoft: 'rgba(156, 69, 100, 0.1)',
      borderStrong: 'rgba(156, 69, 100, 0.32)',
      glowPrimary: 'rgba(226, 154, 178, 0.24)',
      glowSecondary: 'rgba(176, 126, 168, 0.14)',
      tint: 'rgba(250, 228, 236, 0.28)',
    },
  },
  gold: {
    name: 'Astral Gold',
    dark: {
      accent: '#dfc98a',
      accentSoft: 'rgba(223, 201, 138, 0.14)',
      borderStrong: 'rgba(223, 201, 138, 0.38)',
      glowPrimary: 'rgba(223, 198, 128, 0.21)',
      glowSecondary: 'rgba(128, 114, 168, 0.15)',
      tint: 'rgba(14, 13, 20, 0.26)',
    },
    light: {
      accent: '#8a6c24',
      accentSoft: 'rgba(138, 108, 36, 0.1)',
      borderStrong: 'rgba(138, 108, 36, 0.32)',
      glowPrimary: 'rgba(224, 198, 122, 0.24)',
      glowSecondary: 'rgba(152, 136, 186, 0.14)',
      tint: 'rgba(248, 240, 216, 0.28)',
    },
  },
};

const CHAPTER_MOOD_MAP = {
  1: 'indigo',
  2: 'amber',
  3: 'terracotta',
  4: 'sage',
  5: 'gold',
  6: 'indigo',
  7: 'sage',
  8: 'rose',
  9: 'gold',
  10: 'amber',
  11: 'terracotta',
  12: 'rose',
  13: 'sage',
  14: 'indigo',
  15: 'amber',
  16: 'terracotta',
  17: 'rose',
  18: 'gold',
};

export const SAVED_MOOD = {
  name: 'Candlelight',
  dark: {
    accent: '#eab366',
    accentSoft: 'rgba(234, 179, 102, 0.14)',
    borderStrong: 'rgba(234, 179, 102, 0.36)',
    glowPrimary: 'rgba(234, 179, 102, 0.2)',
    glowSecondary: 'rgba(196, 128, 72, 0.14)',
    tint: 'rgba(16, 14, 18, 0.28)',
  },
  light: {
    accent: '#a96221',
    accentSoft: 'rgba(169, 98, 33, 0.11)',
    borderStrong: 'rgba(169, 98, 33, 0.34)',
    glowPrimary: 'rgba(220, 156, 78, 0.24)',
    glowSecondary: 'rgba(196, 128, 72, 0.14)',
    tint: 'rgba(250, 240, 224, 0.18)',
  },
};

export const CHAPTERS = chaptersMeta.chapters.map((chapter) => ({
  ...chapter,
  mood: MOOD_PALETTES[CHAPTER_MOOD_MAP[chapter.number] || 'amber'],
}));

export const VERSES = chaptersMeta.verseIndex;
export const TOTAL_VERSES = chaptersMeta.totalVerses;
