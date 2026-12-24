import { motion } from 'framer-motion';
import { BookOpen, ChevronDown, Globe, Heart, Info, Moon, Sun } from 'lucide-react';
import { LANGUAGES } from '../data/verses';
import { getStrings } from '../data/uiStrings';
import { GitaZLogo } from './GitaZLogo';
import { ProgressBar } from './ProgressBar';

const pressTransition = { type: 'spring', stiffness: 450, damping: 24 };

export function TopBar({
  total,
  current,
  language,
  onOpenLanguages,
  onOpenChapters,
  onOpenAbout,
  theme,
  onToggleTheme,
  showSavedOnly,
  onToggleSavedOnly,
  savedCount,
  canDecreaseFont = true,
  canIncreaseFont = true,
  fontScale = 1,
  onDecreaseFont,
  onIncreaseFont,
}) {
  const activeLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
  const strings = getStrings(language);
  const safeTotal = Math.max(total, 1);

  return (
    <header className="top-bar">
      <div className="brand">
        <GitaZLogo />
      </div>

      <div className="top-bar-progress">
        <ProgressBar total={safeTotal} current={current} showCounter={false} />
      </div>

      <span
        className="progress-counter top-bar-counter"
        aria-label={`${strings.verseLabel} ${current + 1} / ${safeTotal}`}
      >
        {current + 1} / {safeTotal}
      </span>

      <motion.button
        type="button"
        className="chapter-btn"
        onClick={onOpenChapters}
        aria-label={strings.topBar.browseChapters}
        title={strings.topBar.chapters}
        whileTap={{ scale: 0.92 }}
        transition={pressTransition}
      >
        <BookOpen size={15} />
      </motion.button>

      <div className="top-controls" role="toolbar" aria-label="Quick controls">
        <div
          className="font-scale-control"
          role="group"
          aria-label={`Text size ${Math.round(fontScale * 100)}%`}
        >
          <motion.button
            type="button"
            className="font-scale-btn"
            onClick={onDecreaseFont}
            disabled={!canDecreaseFont}
            aria-label={strings.topBar.decreaseFont}
            title={strings.topBar.smallerText}
            whileTap={{ scale: 0.9 }}
            transition={pressTransition}
          >
            A−
          </motion.button>
          <span className="font-scale-divider" aria-hidden="true" />
          <motion.button
            type="button"
            className="font-scale-btn font-scale-btn-lg"
            onClick={onIncreaseFont}
            disabled={!canIncreaseFont}
            aria-label={strings.topBar.increaseFont}
            title={strings.topBar.largerText}
            whileTap={{ scale: 0.9 }}
            transition={pressTransition}
          >
            A+
          </motion.button>
        </div>

        <motion.button
          type="button"
          className="lang-pill"
          onClick={onOpenLanguages}
          aria-label={`${activeLang.name}. ${strings.topBar.changeLanguage}`}
          title={activeLang.name}
          whileTap={{ scale: 0.94 }}
          transition={pressTransition}
        >
          <Globe size={13} />
          <span>{activeLang.short}</span>
          <ChevronDown size={12} />
        </motion.button>

        <motion.button
          type="button"
          className={`icon-btn top-control-btn ${showSavedOnly ? 'active' : ''}`}
          onClick={onToggleSavedOnly}
          aria-label={
            showSavedOnly ? strings.topBar.showAllChapters : strings.topBar.showSavedVerses
          }
          title={
            showSavedOnly
              ? strings.topBar.showingSaved
              : `${strings.topBar.saved} (${savedCount})`
          }
          whileTap={{ scale: 0.88 }}
          animate={{ scale: showSavedOnly ? [1, 1.15, 1] : 1 }}
          transition={pressTransition}
        >
          <Heart size={15} fill={showSavedOnly ? 'currentColor' : 'none'} />
          {savedCount > 0 && !showSavedOnly && (
            <span className="control-badge" aria-hidden="true">
              {savedCount > 99 ? '99+' : savedCount}
            </span>
          )}
        </motion.button>

        <motion.button
          type="button"
          className="icon-btn top-control-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === 'dark' ? strings.topBar.switchToLight : strings.topBar.switchToDark
          }
          title={theme === 'dark' ? strings.topBar.lightMode : strings.topBar.darkMode}
          whileTap={{ scale: 0.88, rotate: theme === 'dark' ? 20 : -20 }}
          transition={pressTransition}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </motion.button>

        <motion.button
          type="button"
          className="icon-btn top-control-btn"
          onClick={onOpenAbout}
          aria-label={strings.topBar.about}
          title={strings.topBar.about}
          whileTap={{ scale: 0.88 }}
          transition={pressTransition}
        >
          <Info size={15} />
        </motion.button>
      </div>
    </header>
  );
}
