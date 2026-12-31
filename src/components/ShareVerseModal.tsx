import { Check, Copy, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Translations } from '../i18n/translations';
import type { Language, ResolvedVerse } from '../types/bible';

interface ShareVerseModalProps {
  verse: ResolvedVerse | null;
  language: Language;
  t: Translations;
  onClose: () => void;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  isThai: boolean
): string[] {
  const lines: string[] = [];
  if (isThai && typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
    const segments = Array.from(segmenter.segment(text), (s) => s.segment);
    let currentLine = '';
    for (const seg of segments) {
      const testLine = currentLine + seg;
      if (ctx.measureText(testLine).width > maxWidth && currentLine.length > 0) {
        lines.push(currentLine.trim());
        currentLine = seg.trimStart();
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
    return lines;
  }

  const words = text.split(/\s+/);
  let currentLine = '';
  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export function ShareVerseModal({
  verse,
  language,
  t,
  onClose,
}: ShareVerseModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!verse) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [verse, onClose]);

  if (!verse) return null;

  const handleCopyText = async () => {
    const formatted = `“${verse.passage.content}”\n— ${verse.passage.reference} (${verse.passage.version_abbreviation} · YouVersion)\n${t.shareModal.cardFooter}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      const area = document.createElement('textarea');
      area.value = formatted;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadImage = () => {
    const canvas = document.createElement('canvas');
    const size = 1080;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm sanctuary cream background
    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    bgGrad.addColorStop(0, '#FDFBF6');
    bgGrad.addColorStop(1, '#F3EBD9');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    // Delicate inner gold frame
    ctx.strokeStyle = 'rgba(183, 131, 47, 0.32)';
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, size - 112, size - 112);

    // Brand header
    ctx.fillStyle = '#96681F';
    ctx.font = '600 24px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LinkIn Bible', size / 2, 138);

    // Thin decorative gold rule
    ctx.strokeStyle = 'rgba(183, 131, 47, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(size / 2 - 44, 168);
    ctx.lineTo(size / 2 + 44, 168);
    ctx.stroke();

    // Scripture text
    const isThai = language === 'th';
    const fontSize = isThai ? 42 : 48;
    const lineHeight = isThai ? 74 : 68;
    ctx.fillStyle = '#162238';
    ctx.font = `500 ${fontSize}px "Cormorant Garamond", "Noto Serif Thai", Georgia, serif`;
    ctx.textAlign = 'center';

    const quote = `“${verse.passage.content}”`;
    const lines = wrapCanvasText(ctx, quote, size - 220, isThai);
    const totalHeight = lines.length * lineHeight;
    let startY = size / 2 - totalHeight / 2 + 20;

    for (const line of lines) {
      ctx.fillText(line, size / 2, startY);
      startY += lineHeight;
    }

    // Reference
    ctx.fillStyle = '#96681F';
    ctx.font = '600 30px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(
      `${verse.passage.reference} · ${verse.passage.version_abbreviation}`,
      size / 2,
      Math.min(startY + 56, size - 170)
    );

    // Footer attribution
    ctx.fillStyle = '#768297';
    ctx.font = '400 20px "Plus Jakarta Sans", "IBM Plex Sans Thai", sans-serif';
    ctx.fillText(t.shareModal.cardFooter, size / 2, size - 98);

    const link = document.createElement('a');
    link.download = `linkin-bible-${verse.usfm.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#162238]/45 backdrop-blur-xs p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-[#FAF8F3] rounded-t-3xl sm:rounded-3xl border border-[#E8E1D3] p-6 sm:p-7 max-h-[92vh] overflow-y-auto animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-[#D6C6A8] rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h3 id="share-modal-title" className="text-lg font-semibold text-[#162238]">
              {t.shareModal.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#4E5B73] mt-0.5">
              {t.shareModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.shareModal.close}
            className="min-h-[40px] min-w-[40px] -mt-1 -mr-2 flex items-center justify-center rounded-xl text-[#4E5B73] hover:text-[#162238] hover:bg-[#F4EFE5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Preview Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#FDFBF6] to-[#F3EBD9] border border-[#E4D5B7] p-7 sm:p-9 text-center mb-6">
          <p className="text-xs font-semibold tracking-wide text-[#96681F]">
            {t.appName}
          </p>
          <div className="w-10 h-px bg-[#C9A25B]/60 mx-auto my-4" />
          <p
            className={`font-scripture text-[#162238] ${
              language === 'th'
                ? 'text-lg sm:text-xl leading-[1.85]'
                : 'text-xl sm:text-2xl leading-[1.5]'
            }`}
          >
            “{verse.passage.content}”
          </p>
          <p className="mt-5 text-sm font-semibold text-[#96681F]">
            {verse.passage.reference} · {verse.passage.version_abbreviation}
          </p>
          <p className="mt-4 text-[11px] text-[#768297]">{t.shareModal.cardFooter}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleDownloadImage}
            className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#162238] text-[#FAF8F3] hover:bg-[#233352] transition-colors text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#E5BC74]" aria-hidden="true" />
            <span>{t.shareModal.downloadImage}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyText}
            className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl border border-[#DFD6C5] bg-white hover:bg-[#F4EFE5] text-[#162238] transition-colors text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#96681F]" aria-hidden="true" />
                <span className="text-[#96681F]">{t.shareModal.copiedText}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#768297]" aria-hidden="true" />
                <span>{t.shareModal.copyText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
