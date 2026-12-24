import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { CHAPTERS } from '../data/verses';
import {
  getCachedInsight,
  getCachedVerseText,
  loadInsightLanguage,
  loadVerseLanguage,
} from '../data/verseLoader';
import { getStrings } from '../data/uiStrings';
import { localizeChapter, localizeTag } from '../data/localizedMeta';
import { Sheet } from './Sheet';

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.04,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
};

function parseJumpQuery(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  const pairMatch = trimmed.match(/^(\d{1,2})\s*[.:\s-]\s*(\d{1,3})$/);
  if (pairMatch) {
    return {
      type: 'verse',
      chapter: Number(pairMatch[1]),
      verse: Number(pairMatch[2]),
    };
  }

  const chapterMatch = trimmed.match(/^(\d{1,2})$/);
  if (chapterMatch) {
    const ch = Number(chapterMatch[1]);
    if (ch >= 1 && ch <= CHAPTERS.length) {
      return { type: 'chapter', chapter: ch };
    }
  }

  return null;
}

export function ChaptersSheet({
  verses,
  language = 'en',
  activeChapter,
  showSavedOnly,
  theme = 'dark',
  onSelectChapter,
  onSelectVerse,
  onClose,
}) {
  const strings = getStrings(language);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchDataReady, setSearchDataReady] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 120);
    return () => window.clearTimeout(timer);
  }, [query]);

  // Warm active verse text & transliteration when searching by keyword
  useEffect(() => {
    if (!debouncedQuery || parseJumpQuery(debouncedQuery)) return;
    let cancelled = false;
    Promise.all([loadVerseLanguage(language), loadInsightLanguage('en')])
      .then(() => {
        if (!cancelled) setSearchDataReady((v) => v + 1);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, language]);

  const jumpTarget = useMemo(() => parseJumpQuery(debouncedQuery), [debouncedQuery]);

  const exactVerseMatch = useMemo(() => {
    if (jumpTarget?.type !== 'verse') return null;
    return (
      verses.find(
        (v) => v.chapter === jumpTarget.chapter && v.verse === jumpTarget.verse
      ) || null
    );
  }, [jumpTarget, verses]);

  const filteredChapters = useMemo(() => {
    if (!debouncedQuery) return CHAPTERS;
    if (jumpTarget?.type === 'chapter') {
      return CHAPTERS.filter((c) => c.number === jumpTarget.chapter);
    }
    if (jumpTarget?.type === 'verse') {
      return CHAPTERS.filter((c) => c.number === jumpTarget.chapter);
    }
    const lower = debouncedQuery.toLowerCase();
    return CHAPTERS.filter((c) => {
      const loc = localizeChapter(c, language);
      return (
        c.title.toLowerCase().includes(lower) ||
        (c.subtitle || '').toLowerCase().includes(lower) ||
        (loc.title || '').toLowerCase().includes(lower) ||
        (loc.subtitle || '').toLowerCase().includes(lower) ||
        (c.subtitleHi || '').toLowerCase().includes(lower) ||
        (c.sanskritName || '').toLowerCase().includes(lower)
      );
    });
  }, [debouncedQuery, jumpTarget]);

  const matchingVerses = useMemo(() => {
    if (!debouncedQuery || jumpTarget) return [];
    const lower = debouncedQuery.toLowerCase();
    const hits = [];

    for (const v of verses) {
      const tag = (v.tag || '').toLowerCase();
      const text = (getCachedVerseText(v.id, language) || '').toLowerCase();
      const translit = (getCachedInsight(v.id)?.transliteration || '').toLowerCase();

      if (tag.includes(lower) || text.includes(lower) || translit.includes(lower)) {
        hits.push({
          verse: v,
          snippet: getCachedVerseText(v.id, language) || v.tag,
        });
        if (hits.length >= 30) break;
      }
    }

    return hits;
    // searchDataReady triggers re-filter once transliteration/language data finishes loading
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, jumpTarget, verses, language, searchDataReady]);

  function handleKeyDown(e) {
    if (e.key !== 'Enter') return;
    if (exactVerseMatch) {
      e.preventDefault();
      onSelectVerse?.(exactVerseMatch.chapter, exactVerseMatch.verse);
    } else if (jumpTarget?.type === 'chapter') {
      e.preventDefault();
      onSelectChapter(jumpTarget.chapter);
    } else if (matchingVerses.length === 1) {
      e.preventDefault();
      const only = matchingVerses[0].verse;
      onSelectVerse?.(only.chapter, only.verse);
    }
  }

  return (
    <Sheet labelledBy="chapters-sheet-title" onClose={onClose}>
      <div className="sheet-header">
        <div className="sheet-title-group">
          <span className="sheet-kicker">{strings.chapters.kicker}</span>
          <h2 id="chapters-sheet-title" className="sheet-title">
            {strings.chapters.title}
          </h2>
        </div>

        <motion.button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label={strings.chapters.close}
          whileTap={{ scale: 0.9 }}
        >
          <X size={16} />
        </motion.button>
      </div>

      <div
        className="chapter-search-wrap"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <Search size={15} className="chapter-search-icon" aria-hidden="true" />
        <input
          type="search"
          className="chapter-search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={strings.chapters.searchPlaceholder}
          aria-label={strings.chapters.searchPlaceholder}
          autoComplete="off"
          spellCheck="false"
        />
        {query && (
          <button
            type="button"
            className="chapter-search-clear"
            onClick={() => {
              setQuery('');
              setDebouncedQuery('');
            }}
            aria-label={strings.chapters.clearSearch}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {exactVerseMatch && (
        <motion.button
          type="button"
          className="chapter-jump-card"
          onClick={() => onSelectVerse?.(exactVerseMatch.chapter, exactVerseMatch.verse)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.985 }}
        >
          <div className="chapter-jump-meta">
            <span className="chapter-jump-label">
              {strings.chapters.jumpTo} · {strings.chapterLabel} {exactVerseMatch.chapter} ·{' '}
              {strings.verseLabel} {exactVerseMatch.verse}
            </span>
            <span className="chapter-jump-snippet">
              {getCachedVerseText(exactVerseMatch.id, language) || exactVerseMatch.tag}
            </span>
          </div>
          <ArrowRight size={16} className="chapter-jump-arrow" aria-hidden="true" />
        </motion.button>
      )}

      {matchingVerses.length > 0 && (
        <div className="chapter-results-section">
          <span className="sheet-label">{strings.chapters.resultsLabel}</span>
          <div className="chapter-results-list">
            {matchingVerses.map(({ verse, snippet }) => (
              <motion.button
                key={verse.id}
                type="button"
                className="chapter-result-item"
                onClick={() => onSelectVerse?.(verse.chapter, verse.verse)}
                whileTap={{ scale: 0.985 }}
              >
                <div className="chapter-result-top">
                  <span className="chapter-num">
                    {verse.chapter}.{verse.verse}
                  </span>
                  <span className="chapter-result-tag">{localizeTag(verse.tag, language)}</span>
                </div>
                <span className="chapter-result-snippet">{snippet}</span>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {filteredChapters.length > 0 ? (
        <motion.div
          className="chapter-list"
          variants={listVariants}
          initial="hidden"
          animate="show"
        >
          {filteredChapters.map((chapter) => {
            const locChapter = localizeChapter(chapter, language);
            const count = verses.filter((v) => v.chapter === chapter.number).length;
            const isActive = !showSavedOnly && activeChapter === chapter.number;
            const moodAccent = chapter.mood?.[theme]?.accent || 'var(--accent)';
            return (
              <motion.button
                key={chapter.number}
                type="button"
                className={`chapter-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectChapter(chapter.number)}
                variants={rowVariants}
                whileTap={{ scale: 0.985 }}
              >
                <div className="chapter-item-left">
                  <span
                    className="chapter-mood-dot"
                    style={{ backgroundColor: moodAccent, color: moodAccent }}
                    aria-hidden="true"
                  />
                  <span className="chapter-num">
                    {strings.chShort} {chapter.number}
                  </span>
                  <div className="chapter-text">
                    <span className="chapter-title">{locChapter.title}</span>
                    <span className="chapter-sub">{locChapter.subtitle}</span>
                  </div>
                </div>
                <span className="chapter-count">
                  {count} {count === 1 ? strings.verseSingular : strings.versesLabel}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      ) : (
        debouncedQuery &&
        !exactVerseMatch &&
        matchingVerses.length === 0 && (
          <p className="chapter-no-results">{strings.chapters.noResults}</p>
        )
      )}
    </Sheet>
  );
}
