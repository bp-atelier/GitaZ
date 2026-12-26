import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';

const DISMISS_KEY = 'gitaz_pwa_install_dismissed_at';
const DISMISS_COOLDOWN_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function isStandaloneMode() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIosSafari() {
  const ua = window.navigator.userAgent || '';
  const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

function wasRecentlyDismissed() {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const timestamp = Number(raw);
    if (!Number.isFinite(timestamp)) return false;
    return Date.now() - timestamp < DISMISS_COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIosHint, setIsIosHint] = useState(false);

  useEffect(() => {
    if (isStandaloneMode() || wasRecentlyDismissed()) return;

    function handleBeforeInstallPrompt(e) {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsIosHint(false);
      setShowBanner(true);
    }

    function handleAppInstalled() {
      setDeferredPrompt(null);
      setShowBanner(false);
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    let iosTimer;
    if (isIosSafari()) {
      iosTimer = window.setTimeout(() => {
        setIsIosHint(true);
        setShowBanner(true);
      }, 2500);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (iosTimer) window.clearTimeout(iosTimer);
    };
  }, []);

  async function handleInstall() {
    if (!deferredPrompt) return;
    try {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
    } finally {
      setDeferredPrompt(null);
      setShowBanner(false);
    }
  }

  function handleDismiss() {
    setShowBanner(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          className="install-banner"
          role="dialog"
          aria-label="Install GitaZ"
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}icons/icon-192.png`}
            alt=""
            className="install-banner-icon"
            width="36"
            height="36"
          />
          <div className="install-banner-copy">
            <strong>Install GitaZ</strong>
            <span>
              {isIosHint
                ? 'Tap Share, then "Add to Home Screen"'
                : 'Read calmly, offline anytime'}
            </span>
          </div>
          {!isIosHint && (
            <button
              type="button"
              className="install-banner-btn"
              onClick={handleInstall}
            >
              <Download size={14} strokeWidth={2.1} aria-hidden="true" />
              <span>Install</span>
            </button>
          )}
          <button
            type="button"
            className="install-banner-close"
            onClick={handleDismiss}
            aria-label="Dismiss install prompt"
          >
            <X size={15} strokeWidth={2} />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
