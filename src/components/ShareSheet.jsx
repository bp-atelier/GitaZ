import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, Image as ImageIcon, Share2, X } from 'lucide-react';
import { getStrings } from '../data/uiStrings';
import { localizeTag } from '../data/localizedMeta';
import { canvasToBlob, renderQuoteCard } from '../utils/renderQuoteCard';
import { Sheet } from './Sheet';

export function ShareSheet({
  verse,
  language = 'en',
  theme = 'dark',
  mood,
  onCopyText,
  onToast,
  onClose,
}) {
  const strings = getStrings(language);
  const [format, setFormat] = useState('story'); // 'story' | 'post'
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isRendering, setIsRendering] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const verseText = verse.text[language] || verse.text.en || '';
  const localizedTag = localizeTag(verse.tag, language);
  const reference = `${strings.chapterLabel} ${verse.chapter} · ${strings.verseLabel} ${verse.verse}`;

  useEffect(() => {
    let cancelled = false;
    setIsRendering(true);

    renderQuoteCard({
      text: verseText,
      tag: localizedTag,
      reference,
      mood,
      theme,
      language,
      format,
    })
      .then((canvas) => {
        if (cancelled) return;
        setPreviewUrl(canvas.toDataURL('image/png'));
      })
      .catch(() => {
        if (!cancelled) setPreviewUrl(null);
      })
      .finally(() => {
        if (!cancelled) setIsRendering(false);
      });

    return () => {
      cancelled = true;
    };
  }, [verseText, localizedTag, reference, mood, theme, language, format]);

  async function handleShareImage() {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const canvas = await renderQuoteCard({
        text: verseText,
        tag: localizedTag,
        reference,
        mood,
        theme,
        language,
        format,
      });
      const blob = await canvasToBlob(canvas);
      const fileName = `gitaz-${verse.chapter}-${verse.verse}-${format}.png`;
      const file = new File([blob], fileName, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `GitaZ · ${verse.chapter}.${verse.verse}`,
        });
        onToast?.(strings.share.sharedToast);
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        onToast?.(strings.share.savedImageToast);
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        onToast?.(strings.share.imageFailedToast);
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Sheet labelledBy="share-sheet-title" onClose={onClose}>
      <div className="sheet-header">
        <div className="sheet-title-group">
          <span className="sheet-kicker">
            {strings.chapterLabel} {verse.chapter} · {strings.verseLabel} {verse.verse}
          </span>
          <h2 id="share-sheet-title" className="sheet-title">
            {strings.share.title}
          </h2>
        </div>

        <motion.button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label={strings.share.close}
          whileTap={{ scale: 0.9 }}
        >
          <X size={16} />
        </motion.button>
      </div>

      <div
        className="share-format-toggle"
        role="tablist"
        aria-label={strings.share.formatLabel}
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          role="tab"
          aria-selected={format === 'story'}
          className={`share-format-btn ${format === 'story' ? 'active' : ''}`}
          onClick={() => setFormat('story')}
        >
          {strings.share.storyFormat}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={format === 'post'}
          className={`share-format-btn ${format === 'post' ? 'active' : ''}`}
          onClick={() => setFormat('post')}
        >
          {strings.share.postFormat}
        </button>
      </div>

      <div className={`share-preview-wrap ${format}`}>
        {previewUrl && !isRendering ? (
          <img
            src={previewUrl}
            alt={`GitaZ quote card ${verse.chapter}.${verse.verse}`}
            className="share-preview-img"
          />
        ) : (
          <div className="share-preview-loading">
            <ImageIcon size={28} strokeWidth={1.5} aria-hidden="true" />
            <span>{strings.share.rendering}</span>
          </div>
        )}
      </div>

      <div className="about-actions share-actions">
        <motion.button
          type="button"
          className="about-action-btn about-btn-secondary"
          onClick={onCopyText}
          whileTap={{ scale: 0.96 }}
        >
          <Copy size={15} strokeWidth={1.9} />
          <span>{strings.share.copyText}</span>
        </motion.button>

        <motion.button
          type="button"
          className="about-action-btn about-btn-primary"
          onClick={handleShareImage}
          disabled={isSaving}
          whileTap={{ scale: 0.96 }}
        >
          {navigator.canShare ? (
            <Share2 size={15} strokeWidth={1.9} />
          ) : (
            <Download size={15} strokeWidth={1.9} />
          )}
          <span>{isSaving ? strings.share.saving : strings.share.shareImage}</span>
        </motion.button>
      </div>
    </Sheet>
  );
}
