import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { LANGUAGES } from '../data/verses';
import { getStrings } from '../data/uiStrings';
import { Sheet } from './Sheet';

const gridVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.025,
      delayChildren: 0.04,
    },
  },
};

const optionVariants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
  },
};

export function LanguageSheet({ language, onSelectLanguage, onClose }) {
  const strings = getStrings(language);
  const availableLanguages = LANGUAGES.filter((l) => l.available);
  const upcomingIndian = LANGUAGES.filter((l) => !l.available && l.group === 'indian');
  const upcomingInternational = LANGUAGES.filter(
    (l) => !l.available && l.group === 'international'
  );

  return (
    <Sheet labelledBy="language-sheet-title" onClose={onClose}>
      <div className="sheet-header">
        <div className="sheet-title-group">
          <span className="sheet-kicker">{strings.languages.kicker}</span>
          <h2 id="language-sheet-title" className="sheet-title">
            {strings.languages.title}
          </h2>
        </div>

        <motion.button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label={strings.languages.close}
          whileTap={{ scale: 0.9 }}
        >
          <X size={16} />
        </motion.button>
      </div>

      <div className="sheet-section" style={{ borderTop: 'none', paddingTop: 4 }}>
        <span className="sheet-label">{strings.languages.availableNow}</span>
        <motion.div
          className="lang-grid"
          variants={gridVariants}
          initial="hidden"
          animate="show"
        >
          {availableLanguages.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <motion.button
                key={lang.code}
                type="button"
                className={`lang-option ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectLanguage(lang.code)}
                variants={optionVariants}
                whileTap={{ scale: 0.96 }}
              >
                <div className="lang-option-text">
                  <span className="lang-native">{lang.nativeName}</span>
                  <span className="lang-english">{lang.name}</span>
                </div>
                {isSelected && <Check size={16} />}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div className="sheet-section">
        <span className="sheet-label">{strings.languages.comingSoon}</span>

        <span className="lang-group-label">{strings.languages.indianLanguages}</span>
        <motion.div
          className="lang-grid upcoming"
          variants={gridVariants}
          initial="hidden"
          animate="show"
        >
          {upcomingIndian.map((lang) => (
            <motion.div
              key={lang.code}
              className="lang-option disabled"
              aria-disabled="true"
              variants={optionVariants}
            >
              <div className="lang-option-text">
                <span className="lang-native">{lang.nativeName}</span>
                <span className="lang-english">{lang.name}</span>
              </div>
              <span className="soon-badge">{strings.languages.soon}</span>
            </motion.div>
          ))}
        </motion.div>

        <span className="lang-group-label lang-group-spaced">
          {strings.languages.internationalLanguages}
        </span>
        <motion.div
          className="lang-grid upcoming"
          variants={gridVariants}
          initial="hidden"
          animate="show"
        >
          {upcomingInternational.map((lang) => (
            <motion.div
              key={lang.code}
              className="lang-option disabled"
              aria-disabled="true"
              variants={optionVariants}
            >
              <div className="lang-option-text">
                <span className="lang-native">{lang.nativeName}</span>
                <span className="lang-english">{lang.name}</span>
              </div>
              <span className="soon-badge">{strings.languages.soon}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Sheet>
  );
}
