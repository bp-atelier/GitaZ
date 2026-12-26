import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Heart, Share2 } from 'lucide-react';
import { CHAPTERS, SAVED_MOOD, VERSES } from './data/verses';
import {
  getCachedInsight,
  getCachedVerseMap,
  isVerseLanguageLoaded,
  loadInsightLanguage,
  loadVerseLanguage,
  prefetchIdleLanguages,
} from './data/verseLoader';
import { getStrings } from './data/uiStrings';
import { localizeTag } from './data/localizedMeta';
import { ensureScriptFont, getScriptConfig } from './utils/scriptConfig';
import { useSpeech } from './hooks/useSpeech';
import { TopBar } from './components/TopBar';
import { VerseCard } from './components/VerseCard';
import { InsightSheet } from './components/InsightSheet';
import { ChaptersSheet } from './components/ChaptersSheet';
import { LanguageSheet } from './components/LanguageSheet';
import { AboutSheet } from './components/AboutSheet';
import { ShareSheet } from './components/ShareSheet';
import { InstallPrompt } from './components/InstallPrompt';

const STORAGE_SAVED_KEY = 'gita_genz_saved_ids';
const STORAGE_THEME_KEY = 'gita_genz_theme';
const STORAGE_LANG_KEY = 'gita_genz_lang';
const STORAGE_PROGRESS_KEY = 'gita_genz_progress';
const STORAGE_FONT_SCALE_KEY = 'gita_genz_font_scale';

const FONT_SCALES = [0.9, 1, 1.15, 1.3];

const pressSpring = { type: 'spring', stiffness: 450, damping: 24 };

function readStoredIds() {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function readStoredProgress() {
  const fallback = { chapter: CHAPTERS[0].number, index: 0 };
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const validChapter = CHAPTERS.some((c) => c.number === parsed?.chapter)
      ? parsed.chapter
      : fallback.chapter;
    const rawIndex = Number(parsed?.index);
    const validIndex = Number.isFinite(rawIndex) && rawIndex >= 0 ? Math.floor(rawIndex) : 0;
    return { chapter: validChapter, index: validIndex };
  } catch {
    return fallback;
  }
}

function readStoredFontScale() {
  try {
    const raw = Number(localStorage.getItem(STORAGE_FONT_SCALE_KEY));
    if (FONT_SCALES.includes(raw)) return raw;
    return 1;
  } catch {
    return 1;
  }
}

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem(STORAGE_LANG_KEY) || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_THEME_KEY) || 'dark');
  const [fontScale, setFontScale] = useState(readStoredFontScale);
  const [savedIds, setSavedIds] = useState(readStoredIds);
  const [savedDeckIds, setSavedDeckIds] = useState([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [heartBubbles, setHeartBubbles] = useState([]);
  const [initialProgress] = useState(readStoredProgress);
  const [activeChapter, setActiveChapter] = useState(initialProgress.chapter);
  const [chapterIndex, setChapterIndex] = useState(initialProgress.index);
  const [savedIndex, setSavedIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [activeSheet, setActiveSheet] = useState(null); // 'insight' | 'chapters' | 'languages' | 'about' | null
  const [toast, setToast] = useState(null);
  const [dataVersion, setDataVersion] = useState(0);
  const strings = useMemo(() => getStrings(language), [language]);

  // Ensure active language pack + script font are loaded immediately
  useEffect(() => {
    let cancelled = false;
    ensureScriptFont(language);
    loadVerseLanguage(language)
      .then(() => {
        if (!cancelled) setDataVersion((v) => v + 1);
      })
      .catch(() => {
        // Fallback: try English if selected language fails
        if (language !== 'en') {
          loadVerseLanguage('en').then(() => {
            if (!cancelled) setDataVersion((v) => v + 1);
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [language]);

  // Prefetch secondary languages (hi/sa/en) & insights when browser is idle
  useEffect(() => {
    const cancel = prefetchIdleLanguages(language, () => {
      setDataVersion((v) => v + 1);
    });
    return cancel;
  }, [language]);

  // Ensure insight & Sanskrit packs are ready when Unpack sheet opens
  useEffect(() => {
    if (activeSheet !== 'insight') return;
    let cancelled = false;
    const tasks = [loadInsightLanguage('en'), loadVerseLanguage('sa')];
    if (language !== 'en') {
      tasks.push(loadInsightLanguage(language));
    }
    Promise.all(tasks)
      .then(() => {
        if (!cancelled) setDataVersion((v) => v + 1);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeSheet, language]);

  const deck = useMemo(() => {
    if (showSavedOnly) {
      return VERSES.filter((v) => savedDeckIds.includes(v.id));
    }
    return VERSES.filter((v) => v.chapter === activeChapter);
  }, [showSavedOnly, savedDeckIds, activeChapter]);

  const index = showSavedOnly ? savedIndex : chapterIndex;
  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const activeVerseMeta = deck[safeIndex] || null;
  const isSaved = activeVerseMeta ? savedIds.includes(activeVerseMeta.id) : false;

  const activeVerse = useMemo(() => {
    if (!activeVerseMeta) return null;
    const id = activeVerseMeta.id;
    const enMap = getCachedVerseMap('en');
    const hiMap = getCachedVerseMap('hi');
    const saMap = getCachedVerseMap('sa');
    const activeMap = getCachedVerseMap(language);
    const insight = getCachedInsight(id, language) || {
      transliteration: '',
      explanation: '',
      explanationLang: 'en',
      explanationHi: '',
      genzTake: '',
      genzTakeLang: 'en',
    };
    const text = {
      en: enMap?.[id] ?? '',
      hi: hiMap?.[id] ?? '',
      sa: saMap?.[id] ?? '',
    };
    if (activeMap && activeMap[id] != null) {
      text[language] = activeMap[id];
    }
    return {
      ...activeVerseMeta,
      text,
      insight,
    };
    // dataVersion triggers re-hydration once a lazy JSON pack finishes loading
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeVerseMeta, language, dataVersion]);

  const isVerseLoading =
    Boolean(activeVerseMeta) &&
    !isVerseLanguageLoaded(language) &&
    !isVerseLanguageLoaded('en');

  const activeMood = useMemo(() => {
    if (showSavedOnly && !activeVerse) return SAVED_MOOD[theme] || SAVED_MOOD.dark;
    const chapterNum = activeVerse ? activeVerse.chapter : activeChapter;
    const chapter = CHAPTERS.find((c) => c.number === chapterNum) || CHAPTERS[0];
    return chapter.mood?.[theme] || SAVED_MOOD[theme] || SAVED_MOOD.dark;
  }, [showSavedOnly, activeVerse, activeChapter, theme]);

  const moodStyle = useMemo(
    () => ({
      '--accent': activeMood.accent,
      '--accent-soft': activeMood.accentSoft,
      '--border-strong': activeMood.borderStrong,
      '--mood-glow-1': activeMood.glowPrimary,
      '--mood-glow-2': activeMood.glowSecondary,
      '--mood-tint': activeMood.tint,
    }),
    [activeMood]
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_LANG_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    document.documentElement.style.setProperty('--text-scale', String(fontScale));
    localStorage.setItem(STORAGE_FONT_SCALE_KEY, String(fontScale));
  }, [fontScale]);

  useEffect(() => {
    if (showSavedOnly) return;
    try {
      localStorage.setItem(
        STORAGE_PROGRESS_KEY,
        JSON.stringify({ chapter: activeChapter, index: safeIndex })
      );
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [showSavedOnly, activeChapter, safeIndex]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__gitaToastTimer);
    window.__gitaToastTimer = window.setTimeout(() => setToast(null), 1900);
  }, []);

  const { speechSupported, isSpeaking, speakSource, toggleSpeak, stopSpeech } = useSpeech({
    onError: showToast,
  });

  // Stop reading aloud whenever the verse, language, or open sheet changes
  useEffect(() => {
    stopSpeech();
  }, [activeVerse?.id, language, activeSheet, stopSpeech]);

  const handleToggleSpeak = useCallback(() => {
    if (!activeVerse) return;
    const hasActiveLang = Boolean(activeVerse.text[language]);
    const effectiveLang = hasActiveLang ? language : 'en';
    const text = activeVerse.text[effectiveLang] || activeVerse.text.en;
    const cfg = getScriptConfig(effectiveLang);
    toggleSpeak({
      text,
      language: effectiveLang,
      speechLangs: cfg.speechLangs,
      fallbackLang: cfg.fallbackLang,
      rate: cfg.speechRate,
      source: 'verse',
    });
  }, [activeVerse, language, toggleSpeak]);

  const handleToggleSpeakInsight = useCallback(() => {
    if (!activeVerse) return;
    const deeperMeaning = activeVerse.insight.explanation || '';
    const deeperLang = activeVerse.insight.explanationLang || 'en';
    const takeawayText = activeVerse.insight.genzTake || activeVerse.insight.takeaway || '';
    const parts = [deeperMeaning, takeawayText].filter(Boolean);
    if (parts.length === 0) return;

    const cfg = getScriptConfig(deeperLang);
    toggleSpeak({
      text: parts.join('. '),
      language: deeperLang,
      speechLangs: cfg.speechLangs,
      fallbackLang: cfg.fallbackLang,
      rate: cfg.speechRate,
      source: 'insight',
    });
  }, [activeVerse, toggleSpeak]);

  const handleDecreaseFontScale = useCallback(() => {
    setFontScale((prev) => {
      const idx = FONT_SCALES.indexOf(prev);
      return idx > 0 ? FONT_SCALES[idx - 1] : prev;
    });
  }, []);

  const handleIncreaseFontScale = useCallback(() => {
    setFontScale((prev) => {
      const idx = FONT_SCALES.indexOf(prev);
      return idx >= 0 && idx < FONT_SCALES.length - 1 ? FONT_SCALES[idx + 1] : prev;
    });
  }, []);

  const handleNext = useCallback(() => {
    if (deck.length <= 1) return;
    setDirection('next');
    if (showSavedOnly) {
      setSavedIndex((prev) => (prev + 1) % deck.length);
    } else {
      setChapterIndex((prev) => (prev + 1) % deck.length);
    }
  }, [deck.length, showSavedOnly]);

  const handlePrev = useCallback(() => {
    if (deck.length <= 1) return;
    setDirection('prev');
    if (showSavedOnly) {
      setSavedIndex((prev) => (prev - 1 + deck.length) % deck.length);
    } else {
      setChapterIndex((prev) => (prev - 1 + deck.length) % deck.length);
    }
  }, [deck.length, showSavedOnly]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (activeSheet) return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSheet, handleNext, handlePrev]);

  function handleSelectChapter(chapterNum) {
    setShowSavedOnly(false);
    setActiveChapter(chapterNum);
    setDirection('next');
    setChapterIndex(0);
    setActiveSheet(null);
    try {
      localStorage.setItem(
        STORAGE_PROGRESS_KEY,
        JSON.stringify({ chapter: chapterNum, index: 0 })
      );
    } catch {
      // Ignore storage errors
    }
  }

  function handleSelectVerse(chapterNum, verseNum) {
    const chapterVerses = VERSES.filter((v) => v.chapter === chapterNum);
    const targetIdx = chapterVerses.findIndex((v) => v.verse === verseNum);
    const safeIdx = targetIdx >= 0 ? targetIdx : 0;
    setShowSavedOnly(false);
    setActiveChapter(chapterNum);
    setDirection('next');
    setChapterIndex(safeIdx);
    setActiveSheet(null);
    try {
      localStorage.setItem(
        STORAGE_PROGRESS_KEY,
        JSON.stringify({ chapter: chapterNum, index: safeIdx })
      );
    } catch {
      // Ignore storage errors
    }
  }

  function handleSelectLanguage(code) {
    setLanguage(code);
    setActiveSheet(null);
  }

  function handleToggleSave() {
    if (!activeVerse) return;
    const exists = savedIds.includes(activeVerse.id);
    const nowSaved = !exists;
    setSavedIds((prev) =>
      exists ? prev.filter((id) => id !== activeVerse.id) : [...prev, activeVerse.id]
    );
    const bubbleId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setHeartBubbles((prev) => [...prev, { id: bubbleId, saved: nowSaved }]);
  }

  function handleBubbleComplete(bubbleId) {
    setHeartBubbles((prev) => prev.filter((b) => b.id !== bubbleId));
  }

  function handleOpenShare() {
    if (!activeVerse) return;
    setActiveSheet('share');
  }

  async function handleCopyVerseText() {
    if (!activeVerse) return;
    const verseText = activeVerse.text[language] || activeVerse.text.en;
    const shareText = `"${verseText}"\n— Bhagavad Gita ${activeVerse.chapter}.${activeVerse.verse} · GitaZ`;
    try {
      await navigator.clipboard.writeText(shareText);
      showToast(strings.dock.copiedToast);
    } catch {
      if (navigator.share) {
        try {
          await navigator.share({ text: shareText });
          return;
        } catch {
          // Fall through to error toast
        }
      }
      showToast(strings.dock.copyFailedToast);
    }
  }

  function handleToggleSavedOnly() {
    setShowSavedOnly((prev) => {
      const next = !prev;
      if (next) {
        setSavedDeckIds(savedIds);
        setSavedIndex(0);
      }
      return next;
    });
    setDirection('next');
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell" style={moodStyle}>
        <img
          src={`${import.meta.env.BASE_URL}ambient-backdrop.jpg`}
          alt=""
          className="ambient-image"
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="ambient-tint" aria-hidden="true" />
        <div className="ambient-glow" aria-hidden="true">
          <motion.div
            className="mood-orb mood-orb-primary"
            animate={{ x: ['-50%', '-46%', '-54%', '-50%'], y: [0, -14, 8, 0], scale: [1, 1.06, 0.96, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="mood-orb mood-orb-secondary"
            animate={{ x: [0, -18, 12, 0], y: [0, 16, -10, 0], scale: [1, 0.95, 1.08, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, x: '-50%', y: -12, scale: 0.96 }}
              animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
              exit={{ opacity: 0, x: '-50%', y: -8, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="app-frame">
          <TopBar
            total={Math.max(deck.length, 1)}
            current={safeIndex}
            language={language}
            onOpenLanguages={() => setActiveSheet('languages')}
            onOpenChapters={() => setActiveSheet('chapters')}
            onOpenAbout={() => setActiveSheet('about')}
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            showSavedOnly={showSavedOnly}
            onToggleSavedOnly={handleToggleSavedOnly}
            savedCount={savedIds.length}
            canDecreaseFont={fontScale > FONT_SCALES[0]}
            canIncreaseFont={fontScale < FONT_SCALES[FONT_SCALES.length - 1]}
            fontScale={fontScale}
            onDecreaseFont={handleDecreaseFontScale}
            onIncreaseFont={handleIncreaseFontScale}
          />

          {activeVerse ? (
            <>
              <VerseCard
                verse={activeVerse}
                language={language}
                isLoading={isVerseLoading}
                direction={direction}
                canNavigate={deck.length > 1}
                isSpeaking={isSpeaking && speakSource === 'verse'}
                speechSupported={speechSupported}
                onToggleSpeak={handleToggleSpeak}
                onNext={handleNext}
                onPrev={handlePrev}
              />

              <footer className="bottom-dock">
                <div className="action-row">
                  <div className="heart-anchor dock-left">
                    <AnimatePresence>
                      {heartBubbles.map((bubble) => (
                        <motion.span
                          key={bubble.id}
                          className={`heart-bubble ${bubble.saved ? 'saved' : 'removed'}`}
                          aria-hidden="true"
                          initial={{ opacity: 0, y: 0, x: 0, scale: 0.4 }}
                          animate={{
                            opacity: [0, 0.96, 0.85, 0],
                            y: [0, -22, -48, -76],
                            x: bubble.saved ? [0, 6, -4, 3] : [0, -6, 4, -2],
                            scale: [0.4, 1.08, 0.98, 0.8],
                          }}
                          transition={{
                            duration: 1.25,
                            ease: [0.22, 1, 0.36, 1],
                            times: [0, 0.25, 0.65, 1],
                          }}
                          onAnimationComplete={() => handleBubbleComplete(bubble.id)}
                        >
                          <Heart
                            size={13}
                            strokeWidth={2}
                            fill={bubble.saved ? 'currentColor' : 'none'}
                          />
                        </motion.span>
                      ))}
                    </AnimatePresence>

                    <motion.button
                      type="button"
                      className={`icon-btn dock-btn ${isSaved ? 'active' : ''}`}
                      onClick={handleToggleSave}
                      aria-label={isSaved ? strings.dock.removeSaved : strings.dock.saveVerse}
                      title={isSaved ? strings.dock.saved : strings.dock.saveVerse}
                      whileTap={{ scale: 0.85 }}
                      animate={{ scale: isSaved ? [1, 1.18, 1] : 1 }}
                      transition={pressSpring}
                    >
                      <Heart size={21} strokeWidth={1.85} fill={isSaved ? 'currentColor' : 'none'} />
                    </motion.button>
                  </div>

                  <motion.button
                    type="button"
                    className="insight-trigger dock-center"
                    onClick={() => setActiveSheet('insight')}
                    whileTap={{ scale: 0.94 }}
                    transition={pressSpring}
                  >
                    <span>{strings.dock.unpack}</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    className="icon-btn dock-btn dock-right"
                    onClick={handleOpenShare}
                    aria-label={strings.dock.shareAria}
                    title={strings.dock.share}
                    whileTap={{ scale: 0.88 }}
                    transition={pressSpring}
                  >
                    <Share2 size={21} strokeWidth={1.85} />
                  </motion.button>
                </div>
              </footer>
            </>
          ) : (
            <main className="verse-stage">
              <motion.div
                className="empty-state"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2>{strings.emptySaved.title}</h2>
                <p>{strings.emptySaved.body}</p>
                <motion.button
                  type="button"
                  className="insight-trigger"
                  onClick={() => setShowSavedOnly(false)}
                  whileTap={{ scale: 0.94 }}
                  transition={pressSpring}
                >
                  {strings.emptySaved.backToChapter} {activeChapter}
                </motion.button>
              </motion.div>
            </main>
          )}
        </div>

        <AnimatePresence>
          {activeSheet === 'insight' && activeVerse && (
            <InsightSheet
              key="insight"
              verse={activeVerse}
              language={language}
              isSpeaking={isSpeaking && speakSource === 'insight'}
              speechSupported={speechSupported}
              onToggleSpeak={handleToggleSpeakInsight}
              onClose={() => setActiveSheet(null)}
            />
          )}

          {activeSheet === 'chapters' && (
            <ChaptersSheet
              key="chapters"
              verses={VERSES}
              language={language}
              activeChapter={activeChapter}
              showSavedOnly={showSavedOnly}
              theme={theme}
              onSelectChapter={handleSelectChapter}
              onSelectVerse={handleSelectVerse}
              onClose={() => setActiveSheet(null)}
            />
          )}

          {activeSheet === 'languages' && (
            <LanguageSheet
              key="languages"
              language={language}
              onSelectLanguage={handleSelectLanguage}
              onClose={() => setActiveSheet(null)}
            />
          )}

          {activeSheet === 'about' && (
            <AboutSheet
              key="about"
              language={language}
              savedCount={savedIds.length}
              onToast={showToast}
              onClose={() => setActiveSheet(null)}
            />
          )}

          {activeSheet === 'share' && activeVerse && (
            <ShareSheet
              key="share"
              verse={activeVerse}
              language={language}
              theme={theme}
              mood={activeMood}
              onCopyText={handleCopyVerseText}
              onToast={showToast}
              onClose={() => setActiveSheet(null)}
            />
          )}
        </AnimatePresence>
        <InstallPrompt />
      </div>
    </MotionConfig>
  );
}
