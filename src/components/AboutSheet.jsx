import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Coffee,
  Copy,
  ExternalLink,
  Heart,
  QrCode,
  Smartphone,
  X,
} from 'lucide-react';
import { CHAPTERS, VERSES } from '../data/verses';
import { getStrings } from '../data/uiStrings';
import { Sheet } from './Sheet';

/**
 * Update these details with your real website, GitHub repo, Buy Me a Coffee link,
 * UPI ID, payee name, and QR image path (`public/upi-qr.png`).
 */
const ABOUT_CONFIG = {
  websiteUrl: 'https://bp-atelier.github.io',
  githubUrl: 'https://github.com/bp-atelier/GitaZ',
  buyMeACoffeeUrl: 'https://buymeacoffee.com/beeshoepew',
  backdropImage: `${import.meta.env.BASE_URL}arjuna-krishna-bg.jpg`,
  upiQrImage: `${import.meta.env.BASE_URL}upi-qr.png`,
  payeeName: 'Bishal Poonia',
  upiId: '7742059898@PTYES',
  paymentNote: 'Tip for GitaZ',
  supportedApps: 'GPay · PhonePe · Paytm · BHIM',
};

const sectionVariants = {
  hidden: { opacity: 0, y: 12 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.05 + i * 0.055, duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  }),
};

const viewVariants = {
  initial: { opacity: 0, x: 14 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, x: -14, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } },
};

export function AboutSheet({ language = 'en', savedCount = 0, onToast, onClose }) {
  const [view, setView] = useState('about'); // 'about' | 'tip' | 'privacy' | 'credits'
  const [copied, setCopied] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const strings = getStrings(language);

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(
    ABOUT_CONFIG.upiId
  )}&pn=${encodeURIComponent(ABOUT_CONFIG.payeeName)}&tn=${encodeURIComponent(
    ABOUT_CONFIG.paymentNote
  )}&cu=INR`;

  async function handleCopyUpi() {
    try {
      await navigator.clipboard.writeText(ABOUT_CONFIG.upiId);
      setCopied(true);
      onToast?.(strings.tip.upiCopiedToast);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast?.(strings.tip.upiCopyFailToast);
    }
  }

  const backdrop = (
    <div className="about-sheet-backdrop" aria-hidden="true">
      <img
        src={ABOUT_CONFIG.backdropImage}
        alt=""
        className="about-sheet-bg-image"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <div className="about-sheet-scrim" />
    </div>
  );

  function renderSubHeader(kicker, title) {
    return (
      <div className="sheet-header">
        <div className="donate-header-left">
          <motion.button
            type="button"
            className="icon-btn"
            onClick={() => setView('about')}
            aria-label={strings.about.backToAbout}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={16} />
          </motion.button>
          <div className="sheet-title-group">
            <span className="sheet-kicker">{kicker}</span>
            <h2 id="about-sheet-title" className="sheet-title">
              {title}
            </h2>
          </div>
        </div>

        <motion.button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label={strings.about.close}
          whileTap={{ scale: 0.9 }}
        >
          <X size={16} />
        </motion.button>
      </div>
    );
  }

  return (
    <Sheet
      labelledBy="about-sheet-title"
      onClose={onClose}
      className="about-sheet-panel"
      panelBackdrop={backdrop}
    >
      <AnimatePresence mode="wait" initial={false}>
        {view === 'about' && (
          <motion.div
            key="about-view"
            className="about-view"
            variants={viewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="sheet-header">
              <div className="sheet-title-group">
                <span className="sheet-kicker">{strings.about.kicker}</span>
                <h2 id="about-sheet-title" className="sheet-title">
                  {strings.about.title}
                </h2>
              </div>

              <motion.button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label={strings.about.close}
                whileTap={{ scale: 0.9 }}
              >
                <X size={16} />
              </motion.button>
            </div>

            <motion.section
              className="about-hero-copy"
              custom={0}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <p className="about-lead">{strings.about.lead}</p>
              <p className="about-sub">{strings.about.sub}</p>
            </motion.section>

            <motion.section
              className="about-stats-section"
              custom={1}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <div className="about-stats">
                <div className="about-stat">
                  <span className="about-stat-value">{CHAPTERS.length}</span>
                  <span className="about-stat-label">{strings.about.statChapters}</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-value">{VERSES.length}</span>
                  <span className="about-stat-label">{strings.about.statVerses}</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-value">{savedCount}</span>
                  <span className="about-stat-label">{strings.about.statSaved}</span>
                </div>
              </div>
            </motion.section>

            <motion.section
              className="about-actions-section"
              custom={2}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <div className="about-actions">
                <motion.a
                  href={ABOUT_CONFIG.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-action-btn about-btn-secondary"
                  whileTap={{ scale: 0.96 }}
                >
                  <span>{strings.about.myWebsite}</span>
                  <ExternalLink size={15} strokeWidth={1.9} />
                </motion.a>

                <motion.button
                  type="button"
                  className="about-action-btn about-btn-primary"
                  onClick={() => setView('tip')}
                  whileTap={{ scale: 0.96 }}
                >
                  <Heart size={15} strokeWidth={2} />
                  <span>{strings.about.sendATip}</span>
                </motion.button>
              </div>

              <nav className="about-footer-links" aria-label="Information links">
                <button
                  type="button"
                  className="about-footer-link"
                  onClick={() => setView('privacy')}
                >
                  {strings.about.footerPrivacy}
                </button>
                <span className="about-footer-sep" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  className="about-footer-link"
                  onClick={() => setView('credits')}
                >
                  {strings.about.footerCredits}
                </button>
                <span className="about-footer-sep" aria-hidden="true">
                  ·
                </span>
                <a
                  href={ABOUT_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-footer-link"
                >
                  {strings.about.footerGitHub}
                </a>
              </nav>
            </motion.section>
          </motion.div>
        )}

        {view === 'tip' && (
          <motion.div
            key="tip-view"
            className="about-view"
            variants={viewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderSubHeader(strings.tip.kicker, strings.tip.title)}

            <motion.section
              className="donate-intro"
              custom={0}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <p className="about-sub">{strings.tip.intro}</p>
            </motion.section>

            <motion.section
              className="donate-qr-section"
              custom={1}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <div className="donate-qr-card">
                {!qrFailed ? (
                  <img
                    src={ABOUT_CONFIG.upiQrImage}
                    alt={`UPI QR code for ${ABOUT_CONFIG.payeeName}`}
                    className="donate-qr-image"
                    onError={() => setQrFailed(true)}
                  />
                ) : (
                  <div className="donate-qr-placeholder">
                    <QrCode size={52} strokeWidth={1.35} />
                    <span>{strings.tip.qrFallbackTop}</span>
                    <code>public/upi-qr.png</code>
                  </div>
                )}
                <span className="donate-qr-caption">{ABOUT_CONFIG.supportedApps}</span>
              </div>
            </motion.section>

            <motion.section
              className="donate-details-section"
              custom={2}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <div className="donate-details-card">
                <div className="donate-detail-row">
                  <span className="donate-detail-label">{strings.tip.payeeName}</span>
                  <span className="donate-detail-value">{ABOUT_CONFIG.payeeName}</span>
                </div>

                <div className="donate-detail-row">
                  <span className="donate-detail-label">{strings.tip.upiId}</span>
                  <div className="donate-upi-copy">
                    <span className="donate-detail-value donate-upi-id">
                      {ABOUT_CONFIG.upiId}
                    </span>
                    <motion.button
                      type="button"
                      className={`donate-copy-btn ${copied ? 'copied' : ''}`}
                      onClick={handleCopyUpi}
                      aria-label={strings.tip.copyUpiAria}
                      whileTap={{ scale: 0.92 }}
                    >
                      {copied ? <Check size={13} strokeWidth={2.4} /> : <Copy size={13} />}
                      <span>{copied ? strings.tip.copied : strings.tip.copy}</span>
                    </motion.button>
                  </div>
                </div>

                <div className="donate-detail-row">
                  <span className="donate-detail-label">{strings.tip.note}</span>
                  <span className="donate-detail-value">{ABOUT_CONFIG.paymentNote}</span>
                </div>
              </div>

              <div className="about-actions donate-actions">
                <motion.a
                  href={upiDeepLink}
                  className="about-action-btn about-btn-primary"
                  whileTap={{ scale: 0.96 }}
                >
                  <Smartphone size={15} strokeWidth={1.9} />
                  <span>{strings.tip.openUpiApp}</span>
                </motion.a>

                <motion.a
                  href={ABOUT_CONFIG.buyMeACoffeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-action-btn about-btn-secondary"
                  whileTap={{ scale: 0.96 }}
                >
                  <Coffee size={15} strokeWidth={1.9} />
                  <span>{strings.tip.buyMeACoffee}</span>
                  <ExternalLink size={13} strokeWidth={1.8} />
                </motion.a>
              </div>

              <p className="about-source-note donate-thanks-note">{strings.tip.thanks}</p>
            </motion.section>
          </motion.div>
        )}

        {view === 'privacy' && (
          <motion.div
            key="privacy-view"
            className="about-view"
            variants={viewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderSubHeader(strings.privacy.kicker, strings.privacy.title)}

            <motion.section
              className="donate-intro"
              custom={0}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <p className="about-sub">{strings.privacy.intro}</p>
            </motion.section>

            <motion.section
              className="info-cards-list"
              custom={1}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              {strings.privacy.items.map((item) => (
                <div key={item.heading} className="info-card">
                  <h3 className="info-card-title">{item.heading}</h3>
                  <p className="info-card-body">{item.body}</p>
                </div>
              ))}
            </motion.section>
          </motion.div>
        )}

        {view === 'credits' && (
          <motion.div
            key="credits-view"
            className="about-view"
            variants={viewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderSubHeader(strings.credits.kicker, strings.credits.title)}

            <motion.section
              className="donate-intro"
              custom={0}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              <p className="about-sub">{strings.credits.intro}</p>
            </motion.section>

            <motion.section
              className="info-cards-list"
              custom={1}
              variants={sectionVariants}
              initial="hidden"
              animate="show"
            >
              {strings.credits.items.map((item) => (
                <div key={item.role} className="info-card">
                  <span className="info-card-role">{item.role}</span>
                  <h3 className="info-card-title">{item.name}</h3>
                  {item.detail && <p className="info-card-body">{item.detail}</p>}
                </div>
              ))}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
