import { useRef } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Square, Volume2 } from 'lucide-react';
import { getStrings } from '../data/uiStrings';
import { localizeTag } from '../data/localizedMeta';
import { getScriptConfig } from '../utils/scriptConfig';

const SWIPE_THRESHOLD = 65;
const VELOCITY_THRESHOLD = 420;

const cardVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction === 'prev' ? -44 : 44,
    scale: 0.97,
    rotate: direction === 'prev' ? -1.4 : 1.4,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction === 'prev' ? 56 : -56,
    scale: 0.96,
    rotate: direction === 'prev' ? 2 : -2,
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

const itemVariants = {
  enter: {
    opacity: 0,
    y: 12,
  },
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.14 },
  },
};

const ornamentVariants = {
  enter: {
    opacity: 0,
    scaleX: 0.45,
  },
  center: {
    opacity: 1,
    scaleX: 1,
    transition: {
      duration: 0.46,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.14 },
  },
};

export function VerseCard({
  verse,
  language,
  isLoading = false,
  direction = 'next',
  canNavigate = true,
  isSpeaking = false,
  speechSupported = false,
  onToggleSpeak,
  onNext,
  onPrev,
}) {
  const draggedRef = useRef(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-180, 0, 180], [-4.5, 0, 4.5]);
  const dragOpacity = useTransform(x, [-220, 0, 220], [0.52, 1, 0.52]);

  const verseText = verse.text[language] || verse.text.en;
  const verseLang = verse.text[language] ? language : 'en';
  const scriptConfig = getScriptConfig(verseLang);
  const strings = getStrings(language);

  function handleDragStart() {
    draggedRef.current = true;
  }

  function handleDragEnd(_event, info) {
    const { offset, velocity } = info;
    if (canNavigate && (offset.x < -SWIPE_THRESHOLD || velocity.x < -VELOCITY_THRESHOLD)) {
      onNext();
    } else if (canNavigate && (offset.x > SWIPE_THRESHOLD || velocity.x > VELOCITY_THRESHOLD)) {
      onPrev();
    }
    x.set(0);
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 60);
  }

  function handleClick(e) {
    if (draggedRef.current || !canNavigate) return;
    if (e.target.closest('button')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const tapX = e.clientX - rect.left;
    // Tap left third -> Previous, tap right two-thirds -> Next
    if (tapX < rect.width * 0.33) {
      onPrev();
    } else {
      onNext();
    }
  }

  return (
    <main
      className="verse-stage"
      onClick={handleClick}
      aria-label={strings.verse.stageAria}
    >
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.article
          key={verse.id}
          className="verse-card"
          aria-live="polite"
          aria-atomic="true"
          custom={direction}
          variants={cardVariants}
          initial="enter"
          animate="center"
          exit="exit"
          drag={canNavigate ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.28}
          dragSnapToOrigin
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          style={{ x, rotate, opacity: dragOpacity }}
        >
          <span className="sr-only">
            {strings.chapterLabel} {verse.chapter}, {strings.verseLabel} {verse.verse}.
          </span>

          <motion.span className="verse-meta" variants={itemVariants}>
            {localizeTag(verse.tag, language)}
          </motion.span>

          <motion.p
            lang={verseLang}
            className={`verse-text ${scriptConfig.scriptClass}`.trim()}
            variants={itemVariants}
            style={isLoading || !verseText ? { opacity: 0.45 } : undefined}
          >
            {verseText || '…'}
          </motion.p>

          <motion.div
            className="verse-ornament"
            aria-hidden="true"
            variants={ornamentVariants}
          >
            <span className="verse-ornament-line" />
            <span className="verse-ornament-diamond" />
            <span className="verse-ornament-line" />
          </motion.div>

          <motion.span className="verse-ref" aria-hidden="true" variants={itemVariants}>
            {strings.chapterLabel} {verse.chapter} · {strings.verseLabel} {verse.verse}
          </motion.span>

          <motion.div
            className="verse-a11y-row"
            variants={itemVariants}
            role="group"
            aria-label="Verse playback and navigation"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <motion.button
              type="button"
              className="a11y-nav-btn"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              disabled={!canNavigate}
              aria-label={strings.verse.previous}
              title={strings.verse.previous}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={16} strokeWidth={1.9} aria-hidden="true" />
            </motion.button>

            {speechSupported && (
              <motion.button
                type="button"
                className={`listen-btn ${isSpeaking ? 'speaking' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSpeak();
                }}
                aria-pressed={isSpeaking}
                aria-label={isSpeaking ? strings.verse.stopReadingVerse : strings.verse.readVerseAloud}
                title={isSpeaking ? strings.verse.stopReading : strings.verse.readAloud}
                whileTap={{ scale: 0.94 }}
              >
                {isSpeaking ? (
                  <>
                    <Square size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    <span>{strings.verse.stop}</span>
                  </>
                ) : (
                  <>
                    <Volume2 size={14} strokeWidth={1.9} aria-hidden="true" />
                    <span>{strings.verse.listen}</span>
                  </>
                )}
              </motion.button>
            )}

            <motion.button
              type="button"
              className="a11y-nav-btn"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              disabled={!canNavigate}
              aria-label={strings.verse.next}
              title={strings.verse.next}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </motion.button>
          </motion.div>
        </motion.article>
      </AnimatePresence>
    </main>
  );
}
