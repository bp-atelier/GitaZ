/**
 * Renders a dynamic-mood GitaZ quote card onto an HTML5 Canvas.
 * Supports Story (9:16 — 1080×1920) and Post (1:1 — 1080×1080) formats.
 */

import { ensureScriptFont, getScriptConfig } from './scriptConfig';

const FORMAT_SIZES = {
  story: { width: 1080, height: 1920 },
  post: { width: 1080, height: 1080 },
};

function wrapLines(ctx, rawText, maxWidth, charWrap = false) {
  const paragraphs = String(rawText || '')
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const lines = [];
  for (const para of paragraphs) {
    if (charWrap) {
      let current = '';
      for (const ch of para) {
        const test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
      continue;
    }

    const words = para.split(/\s+/).filter(Boolean);
    let current = '';

    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }

  return lines.length > 0 ? lines : ['…'];
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export async function renderQuoteCard({
  text,
  tag,
  reference,
  mood,
  theme = 'dark',
  language = 'en',
  format = 'story',
}) {
  await ensureScriptFont(language);
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback fonts if font loading check fails
    }
  }

  const { width, height } = FORMAT_SIZES[format] || FORMAT_SIZES.story;
  const isStory = format === 'story';
  const scriptConfig = getScriptConfig(language);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Theme colors
  const isLight = theme === 'light';
  const bgBase = isLight ? '#f6f0e6' : '#0b0d14';
  const bgEnd = isLight ? '#efe5d4' : '#111420';
  const textPrimary = isLight ? '#1f1b16' : '#f5efe6';
  const textMuted = isLight ? 'rgba(31, 27, 22, 0.56)' : 'rgba(245, 239, 230, 0.52)';
  const accent = mood?.accent || (isLight ? '#b46822' : '#e5a95a');
  const accentSoft = mood?.accentSoft || (isLight ? 'rgba(180,104,34,0.12)' : 'rgba(229,169,90,0.14)');
  const borderStrong = mood?.borderStrong || (isLight ? 'rgba(180,104,34,0.34)' : 'rgba(229,169,90,0.36)');
  const glowPrimary = mood?.glowPrimary || 'rgba(229, 169, 90, 0.22)';
  const glowSecondary = mood?.glowSecondary || 'rgba(148, 92, 54, 0.16)';

  // Base vertical gradient
  const baseGrad = ctx.createLinearGradient(0, 0, 0, height);
  baseGrad.addColorStop(0, bgBase);
  baseGrad.addColorStop(1, bgEnd);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Mood ambient glow orbs
  const orb1 = ctx.createRadialGradient(
    width * 0.5,
    height * (isStory ? 0.82 : 0.92),
    40,
    width * 0.5,
    height * (isStory ? 0.82 : 0.92),
    width * 0.78
  );
  orb1.addColorStop(0, glowPrimary);
  orb1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, width, height);

  const orb2 = ctx.createRadialGradient(
    width * 0.88,
    height * 0.14,
    20,
    width * 0.88,
    height * 0.14,
    width * 0.62
  );
  orb2.addColorStop(0, glowSecondary);
  orb2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, width, height);

  // Subtle editorial outer frame
  const inset = isStory ? 64 : 52;
  ctx.save();
  ctx.strokeStyle = isLight ? 'rgba(31, 27, 22, 0.09)' : 'rgba(245, 239, 230, 0.09)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, inset, inset, width - inset * 2, height - inset * 2, 36);
  ctx.stroke();
  ctx.restore();

  // Compute safe typography box
  const maxTextWidth = width - (isStory ? 196 : 176);
  const maxTextHeight = isStory ? 980 : 540;
  const fontFamily = scriptConfig.fontFamily;
  const { storySize, postSize, minSize, lineHeightRatio } = scriptConfig.canvas;

  let fontSize = isStory ? storySize : postSize;
  const minFontSize = minSize;

  let lines = [];
  let lineHeight = fontSize * lineHeightRatio;

  while (fontSize >= minFontSize) {
    ctx.font = `500 ${fontSize}px ${fontFamily}`;
    lineHeight = fontSize * lineHeightRatio;
    lines = wrapLines(ctx, text, maxTextWidth, scriptConfig.profileName === 'cjkSc' || scriptConfig.profileName === 'cjkJa');
    if (lines.length * lineHeight <= maxTextHeight) break;
    fontSize -= 2;
  }

  const textBlockHeight = lines.length * lineHeight;
  const centerX = width / 2;
  const centerY = isStory ? height * 0.48 : height * 0.47;
  const textTopY = centerY - textBlockHeight / 2;

  // Tag pill above verse
  if (tag) {
    const tagText = tag.toUpperCase();
    ctx.save();
    ctx.font = `600 ${isStory ? 24 : 21}px 'Inter', ${fontFamily}`;
    const tagWidth = ctx.measureText(tagText).width;
    const pillPadX = 32;
    const pillH = isStory ? 58 : 50;
    const pillW = tagWidth + pillPadX * 2;
    const pillY = Math.max(inset + 54, textTopY - pillH - (isStory ? 68 : 44));

    ctx.fillStyle = accentSoft;
    ctx.strokeStyle = borderStrong;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, centerX - pillW / 2, pillY, pillW, pillH, pillH / 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagText, centerX, pillY + pillH / 2 + 1);
    ctx.restore();
  }

  // Verse text
  ctx.save();
  ctx.font = `500 ${fontSize}px ${fontFamily}`;
  ctx.fillStyle = textPrimary;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  lines.forEach((line, idx) => {
    ctx.fillText(line, centerX, textTopY + idx * lineHeight);
  });
  ctx.restore();

  // Delicate diamond ornament below verse
  const ornamentY = Math.min(height - inset - 210, textTopY + textBlockHeight + (isStory ? 62 : 42));
  ctx.save();
  ctx.strokeStyle = borderStrong;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(centerX - 88, ornamentY);
  ctx.lineTo(centerX - 18, ornamentY);
  ctx.moveTo(centerX + 18, ornamentY);
  ctx.lineTo(centerX + 88, ornamentY);
  ctx.stroke();

  ctx.translate(centerX, ornamentY);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = accentSoft;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.fillRect(-6, -6, 12, 12);
  ctx.strokeRect(-6, -6, 12, 12);
  ctx.restore();

  // Reference line
  if (reference) {
    ctx.save();
    ctx.font = `500 ${isStory ? 26 : 23}px 'Inter', -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.fillStyle = textMuted;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(reference.toUpperCase(), centerX, ornamentY + (isStory ? 38 : 28));
    ctx.restore();
  }

  // Subtle GitaZ watermark with accent overlapping Z at the bottom
  const watermarkY = height - inset - (isStory ? 72 : 52);
  ctx.save();
  ctx.translate(centerX - 54, watermarkY - 22);
  ctx.font = `600 38px 'Cormorant Garamond', Georgia, serif`;
  ctx.fillStyle = isLight ? 'rgba(31, 27, 22, 0.72)' : 'rgba(245, 239, 230, 0.76)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Gita', 0, 26);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(64, 5);
  ctx.lineTo(98, 5);
  ctx.lineTo(68, 29);
  ctx.lineTo(101, 29);
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(106, 29, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  return canvas;
}

export function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Could not generate image blob'));
      },
      'image/png',
      0.95
    );
  });
}
