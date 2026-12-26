import { LANGUAGES } from './verses';

const verseCache = new Map();
const versePromises = new Map();
const insightCache = new Map();
const insightPromises = new Map();

const IDLE_PREFETCH_LANGS = ['en', 'hi', 'sa'];

function getSupportedVerseLangs() {
  return LANGUAGES.filter((l) => l.available).map((l) => l.code);
}

function getSupportedInsightLangs() {
  return LANGUAGES.filter((l) => l.available).map((l) => l.code);
}

export function isVerseLanguageLoaded(lang) {
  return verseCache.has(lang);
}

export function getCachedVerseMap(lang) {
  return verseCache.get(lang) || null;
}

export function getCachedVerseText(id, lang) {
  const map = verseCache.get(lang);
  if (map && map[id] != null) return map[id];
  const fallback = verseCache.get('en');
  return fallback && fallback[id] != null ? fallback[id] : '';
}

export function getCachedInsight(id, lang = 'en') {
  const en = insightCache.get('en')?.[id];
  const localized = lang && lang !== 'en' ? insightCache.get(lang)?.[id] : null;
  if (!en && !localized) return null;

  const localizedExplanation =
    localized?.explanation || (lang === 'hi' ? localized?.explanationHi : '') || '';
  const localizedGenZTake = localized?.genzTake || '';

  return {
    transliteration: en?.transliteration || '',
    explanation: localizedExplanation || en?.explanation || '',
    explanationLang: localizedExplanation ? lang : 'en',
    explanationHi: lang === 'hi' ? localized?.explanationHi || '' : '',
    genzTake: localizedGenZTake || en?.genzTake || '',
    genzTakeLang: localizedGenZTake ? lang : 'en',
  };
}

export function loadVerseLanguage(lang) {
  const supported = getSupportedVerseLangs();
  const safeLang = supported.includes(lang) ? lang : 'en';
  if (verseCache.has(safeLang)) {
    return Promise.resolve(verseCache.get(safeLang));
  }
  if (versePromises.has(safeLang)) {
    return versePromises.get(safeLang);
  }

  const promise = fetch(`${import.meta.env.BASE_URL}data/verses-${safeLang}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load verses-${safeLang}.json (${res.status})`);
      return res.json();
    })
    .then((data) => {
      verseCache.set(safeLang, data);
      versePromises.delete(safeLang);
      return data;
    })
    .catch((err) => {
      versePromises.delete(safeLang);
      throw err;
    });

  versePromises.set(safeLang, promise);
  return promise;
}

export function loadInsightLanguage(lang) {
  const supported = getSupportedInsightLangs();
  const safeLang = supported.includes(lang) ? lang : 'en';
  if (insightCache.has(safeLang)) {
    return Promise.resolve(insightCache.get(safeLang));
  }
  if (insightPromises.has(safeLang)) {
    return insightPromises.get(safeLang);
  }

  const promise = fetch(`${import.meta.env.BASE_URL}data/insights-${safeLang}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load insights-${safeLang}.json (${res.status})`);
      return res.json();
    })
    .then((data) => {
      insightCache.set(safeLang, data);
      insightPromises.delete(safeLang);
      return data;
    })
    .catch((err) => {
      insightPromises.delete(safeLang);
      throw err;
    });

  insightPromises.set(safeLang, promise);
  return promise;
}

function scheduleIdle(cb) {
  if (typeof window === 'undefined') return null;
  if (typeof window.requestIdleCallback === 'function') {
    return window.requestIdleCallback(cb, { timeout: 2500 });
  }
  return window.setTimeout(cb, 300);
}

function cancelIdle(handle) {
  if (handle == null || typeof window === 'undefined') return;
  if (typeof window.cancelIdleCallback === 'function') {
    window.cancelIdleCallback(handle);
  } else {
    window.clearTimeout(handle);
  }
}

/**
 * Prefetch secondary languages (hi, sa, en) and insights in the background
 * once the browser is idle so switching languages or opening Unpack feels instant.
 */
export function prefetchIdleLanguages(activeLang = 'en', onLoaded) {
  const supported = getSupportedVerseLangs();
  const queue = [
    ...IDLE_PREFETCH_LANGS.filter((l) => l !== activeLang && supported.includes(l)).map(
      (l) => () => loadVerseLanguage(l).then(() => onLoaded?.('verse', l))
    ),
    () => loadInsightLanguage('en').then(() => onLoaded?.('insight', 'en')),
  ];

  // If active language has its own insight pack, warm it right after English commentary
  if (activeLang !== 'en' && getSupportedInsightLangs().includes(activeLang)) {
    queue.push(() => loadInsightLanguage(activeLang).then(() => onLoaded?.('insight', activeLang)));
  }

  let cancelled = false;
  let idleHandle = null;

  const runNext = (idx) => {
    if (cancelled || idx >= queue.length) return;
    idleHandle = scheduleIdle(() => {
      if (cancelled) return;
      queue[idx]()
        .catch(() => {
          // Prefetch failures are non-fatal; explicit load will retry
        })
        .finally(() => runNext(idx + 1));
    });
  };

  runNext(0);

  return () => {
    cancelled = true;
    cancelIdle(idleHandle);
  };
}
