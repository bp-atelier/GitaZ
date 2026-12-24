import { motion } from 'framer-motion';
import { Square, Volume2, X } from 'lucide-react';
import { getStrings } from '../data/uiStrings';
import { getScriptConfig } from '../utils/scriptConfig';
import { localizeTag } from '../data/localizedMeta';
import { Sheet } from './Sheet';

const sectionVariants = {
  hidden: { opacity: 0, y: 12 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.06 + i * 0.055, duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function InsightSheet({
  verse,
  language = 'en',
  isSpeaking = false,
  speechSupported = false,
  onToggleSpeak,
  onClose,
}) {
  const strings = getStrings(language);
  const deeperMeaning = verse.insight.explanation || '';
  const deeperMeaningLang = verse.insight.explanationLang || 'en';
  const deeperMeaningScript = getScriptConfig(deeperMeaningLang);
  const takeawayText = verse.insight.genzTake || verse.insight.takeaway || '';
  const takeawayLang = verse.insight.genzTakeLang || 'en';
  const takeawayScript = getScriptConfig(takeawayLang);
  const displayTag = localizeTag(verse.tag, language);
  const canSpeak = speechSupported && Boolean(deeperMeaning || takeawayText);

  return (
    <Sheet labelledBy="insight-sheet-title" onClose={onClose}>
      <div className="sheet-header">
        <div className="sheet-title-group">
          <span className="sheet-kicker">
            {strings.chapterLabel} {verse.chapter} · {strings.verseLabel} {verse.verse}
          </span>
          <h2 id="insight-sheet-title" className="sheet-title">
            {displayTag}
          </h2>
        </div>

        <div
          className="sheet-header-actions"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {canSpeak && (
            <motion.button
              type="button"
              className={`listen-btn sheet-listen-btn ${isSpeaking ? 'speaking' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSpeak?.();
              }}
              aria-pressed={isSpeaking}
              aria-label={
                isSpeaking ? strings.insight.stopReadingInsight : strings.insight.readInsightAloud
              }
              title={isSpeaking ? strings.verse.stopReading : strings.verse.readAloud}
              whileTap={{ scale: 0.94 }}
            >
              {isSpeaking ? (
                <>
                  <Square size={10} fill="currentColor" strokeWidth={0} aria-hidden="true" />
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
            className="icon-btn"
            onClick={onClose}
            aria-label={strings.insight.close}
            whileTap={{ scale: 0.9 }}
          >
            <X size={16} />
          </motion.button>
        </div>
      </div>

      {(verse.text.sa || verse.insight.transliteration) && (
        <motion.section
          className="sheet-section"
          custom={0}
          variants={sectionVariants}
          initial="hidden"
          animate="show"
        >
          <span className="sheet-label">{strings.insight.originalSanskrit}</span>
          {verse.text.sa && (
            <p lang="sa" className="sheet-sanskrit">{verse.text.sa}</p>
          )}
          {verse.insight.transliteration && (
            <p className="sheet-translit">{verse.insight.transliteration}</p>
          )}
        </motion.section>
      )}

      {deeperMeaning && (
        <motion.section
          className="sheet-section"
          custom={1}
          variants={sectionVariants}
          initial="hidden"
          animate="show"
        >
          <span className="sheet-label">{strings.insight.deeperMeaning}</span>
          <p
            lang={deeperMeaningLang}
            className={`sheet-body ${deeperMeaningScript.scriptClass}`.trim()}
          >
            {deeperMeaning}
          </p>
        </motion.section>
      )}

      {takeawayText && (
        <motion.section
          className="sheet-section"
          custom={2}
          variants={sectionVariants}
          initial="hidden"
          animate="show"
        >
          <div className="genz-box">
            <span className="sheet-label">{strings.insight.modernTake}</span>
            <p
              lang={takeawayLang}
              className={`sheet-body ${takeawayScript.scriptClass}`.trim()}
              style={{ marginTop: 8 }}
            >
              {takeawayText}
            </p>
          </div>
        </motion.section>
      )}
    </Sheet>
  );
}
