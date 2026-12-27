import { useEffect, useRef, useState } from 'react';
import JSZip from 'jszip';
import {
  Archive,
  Check,
  Code2,
  Copy,
  Download,
  Lock,
  X,
} from 'lucide-react';
import {
  EXPLAINER_CATEGORIES,
  EXPLAINER_TOPICS,
  type ExplainerCategory,
} from '../data/explainers';
import { SHORT_SCRIPTS } from '../data/shortScripts';
import {
  SLIDE_OPTIONS,
  canvasToPngBlob,
  downloadBlob,
  renderShortCanvas,
  type SlideId,
} from '../utils/shortCanvas';
import {
  buildFullArchiveTxt,
  buildSlideCues,
  buildSyncedScriptText,
  getTotalDurationLabel,
} from '../utils/scriptSync';
import { downloadSourceCodeZip } from '../utils/exportSourceZip';

interface CreatorHubModalProps {
  onClose: () => void;
}

type HubFilter = 'Alle' | 'Nur neue' | ExplainerCategory;

const HUB_FILTERS: HubFilter[] = [
  'Alle',
  'Nur neue',
  ...EXPLAINER_CATEGORIES.filter((c): c is ExplainerCategory => c !== 'Alle'),
];

export function CreatorHubModal({ onClose }: CreatorHubModalProps) {
  const [filter, setFilter] = useState<HubFilter>('Nur neue');
  const [topicId, setTopicId] = useState<string>(
    EXPLAINER_TOPICS.find((t) => t.isNew)?.id ?? EXPLAINER_TOPICS[0].id
  );
  const [slideId, setSlideId] = useState<SlideId>('overview');
  const [scriptMode, setScriptMode] = useState<'slides' | 'clean'>('slides');
  const [rendering, setRendering] = useState(false);
  const [zipProgress, setZipProgress] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const visibleTopics = EXPLAINER_TOPICS.filter((t) => {
    if (filter === 'Alle') return true;
    if (filter === 'Nur neue') return Boolean(t.isNew);
    return t.group === filter;
  });

  const topic =
    visibleTopics.find((t) => t.id === topicId) ??
    visibleTopics[0] ??
    EXPLAINER_TOPICS[0];
  const script = SHORT_SCRIPTS[topic.id];
  const slideCues = buildSlideCues(topic);
  const totalDuration = getTotalDurationLabel(slideCues);
  const syncedFullText = buildSyncedScriptText(topic, scriptMode);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    setRendering(true);
    renderShortCanvas(canvas, topic, slideId).finally(() => {
      if (!cancelled) setRendering(false);
    });
    return () => {
      cancelled = true;
    };
  }, [topic, slideId]);

  const handleDownloadCurrentPng = async () => {
    if (!canvasRef.current) return;
    const blob = await canvasToPngBlob(canvasRef.current);
    if (blob) {
      downloadBlob(blob, `${topic.id}-${slideId}-9x16.png`);
    }
  };

  const handleDownloadTopicZip = async () => {
    if (zipProgress) return;
    setZipProgress(`Erstelle ZIP für ${topic.tabLabel}…`);
    try {
      const zip = new JSZip();
      const folder = zip.folder(topic.id) ?? zip;
      const offscreen = document.createElement('canvas');

      for (let i = 0; i < SLIDE_OPTIONS.length; i += 1) {
        const opt = SLIDE_OPTIONS[i];
        setZipProgress(`Slide ${i + 1} / ${SLIDE_OPTIONS.length}: ${opt.label}…`);
        await renderShortCanvas(offscreen, topic, opt.id);
        const blob = await canvasToPngBlob(offscreen);
        if (blob) {
          folder.file(`${opt.id}-9x16.png`, blob);
        }
      }

      folder.file('skript-und-hashtags.txt', buildFullArchiveTxt(topic, SHORT_SCRIPTS[topic.id]));
      setZipProgress('ZIP wird gepackt…');
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(zipBlob, `short-${topic.id}-komplett.zip`);
    } finally {
      setZipProgress(null);
    }
  };

  const handleDownloadBatchZip = async (mode: 'new' | 'all') => {
    if (zipProgress) return;
    const list =
      mode === 'new'
        ? EXPLAINER_TOPICS.filter((t) => Boolean(t.isNew))
        : EXPLAINER_TOPICS;

    setZipProgress(`Starte Komplettpaket (${list.length} Themen)…`);
    try {
      const zip = new JSZip();
      const offscreen = document.createElement('canvas');

      for (let i = 0; i < list.length; i += 1) {
        const entry = list[i];
        setZipProgress(
          `Thema ${i + 1} / ${list.length}: ${entry.tabLabel}…`
        );
        const folder = zip.folder(`${String(i + 1).padStart(2, '0')}-${entry.id}`);
        if (!folder) continue;

        for (const opt of SLIDE_OPTIONS) {
          await renderShortCanvas(offscreen, entry, opt.id);
          const blob = await canvasToPngBlob(offscreen);
          if (blob) {
            folder.file(`${opt.id}-9x16.png`, blob);
          }
        }
        folder.file('skript-und-hashtags.txt', buildFullArchiveTxt(entry, SHORT_SCRIPTS[entry.id]));
      }

      setZipProgress('Komplettpaket wird gepackt…');
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      downloadBlob(
        zipBlob,
        mode === 'new'
          ? `schrauber-turke-neue-${list.length}-shorts.zip`
          : `schrauber-turke-alle-${list.length}-shorts.zip`
      );
    } finally {
      setZipProgress(null);
    }
  };

  const handleDownloadSourceZip = async (mode: 'all' | 'updated') => {
    if (zipProgress) return;
    setZipProgress(
      mode === 'updated'
        ? 'Bereite die 10 geänderten Dateien vor…'
        : 'Bereite kompletten Quellcode vor…'
    );
    try {
      await downloadSourceCodeZip(mode, (msg) => setZipProgress(msg));
    } finally {
      setZipProgress(null);
    }
  };

  const handleCopy = async (field: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Ignore clipboard failures in restricted frames
    }
  };

  const newCount = EXPLAINER_TOPICS.filter((t) => Boolean(t.isNew)).length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-hub-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-xs sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-[#232B38] bg-[#12171F] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col gap-3 border-b border-[#232B38] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <p className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <Lock className="h-3.5 w-3.5 text-[#F87171]" aria-hidden="true" />
              <span>Interne Creator-Ecke · nicht in der Hauptnavigation sichtbar</span>
            </p>
            <h3
              id="creator-hub-title"
              className="mt-1 font-display text-lg font-bold text-white sm:text-xl"
            >
              Short-Pakete laden ({EXPLAINER_TOPICS.length} Themen · 1080 × 1920 px)
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleDownloadBatchZip('new')}
              disabled={Boolean(zipProgress)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#B91C1C] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
              Alle {newCount} neuen als ZIP
            </button>

            <button
              type="button"
              onClick={() => handleDownloadBatchZip('all')}
              disabled={Boolean(zipProgress)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#232B38] bg-[#0B0E12] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#3A465B] hover:text-white disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Alle {EXPLAINER_TOPICS.length} als ZIP
            </button>

            <button
              type="button"
              onClick={() => handleDownloadSourceZip('updated')}
              disabled={Boolean(zipProgress)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#DC2626]/50 bg-[#1B1113] px-3.5 py-2 text-xs font-medium text-[#FCA5A5] transition-colors hover:border-[#DC2626] hover:text-white disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Update (10 Dateien)
            </button>

            <button
              type="button"
              onClick={() => handleDownloadSourceZip('all')}
              disabled={Boolean(zipProgress)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#232B38] bg-[#0B0E12] px-3.5 py-2 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#3A465B] hover:text-white disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Quellcode (ZIP)
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Creator-Ecke schließen"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#232B38] bg-[#0B0E12] text-[#E2E8F0] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {zipProgress && (
          <div className="border-b border-[#232B38] bg-[#1B1113] px-5 py-2.5 text-xs font-medium text-[#FCA5A5] sm:px-7">
            {zipProgress} — Bitte Tab geöffnet lassen, bis der Download startet.
          </div>
        )}

        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-5 sm:p-7 lg:grid-cols-12">
          {/* Left: Filter + Topic List */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <div className="flex flex-wrap gap-1 rounded-lg border border-[#232B38] bg-[#0B0E12] p-1">
              {HUB_FILTERS.map((f) => {
                const active = f === filter;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setFilter(f);
                      const match = EXPLAINER_TOPICS.find((t) =>
                        f === 'Alle'
                          ? true
                          : f === 'Nur neue'
                            ? Boolean(t.isNew)
                            : t.group === f
                      );
                      if (match) {
                        setTopicId(match.id);
                        setSlideId('overview');
                      }
                    }}
                    className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#171E28] text-white'
                        : 'text-[#A3B1C6] hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            <div className="flex max-h-[420px] flex-col gap-1.5 overflow-y-auto pr-1 lg:max-h-[560px]">
              {visibleTopics.map((entry) => {
                const active = entry.id === topic.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setTopicId(entry.id);
                      setSlideId('overview');
                    }}
                    className={`flex flex-col rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#DC2626] bg-[#0B0E12]'
                        : 'border-[#232B38] bg-[#0B0E12]/50 hover:border-[#3A465B]'
                    }`}
                  >
                    <span className="text-[11px] text-[#7A889E]">
                      {entry.group}
                      {entry.isNew ? ' · Neu' : ''}
                    </span>
                    <span className="mt-0.5 text-sm font-semibold text-white">
                      {entry.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: 9:16 Live Preview */}
          <div className="flex flex-col items-center lg:col-span-4">
            <div className="relative w-full max-w-[270px] overflow-hidden rounded-xl border border-[#232B38] bg-[#0B0E12] shadow-lg">
              <canvas
                ref={canvasRef}
                className="block h-auto w-full aspect-[9/16]"
                aria-label={`9:16 Vorschau ${topic.tabLabel}`}
              />
              {rendering && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#0B0E12]/60 text-xs font-medium text-[#E2E8F0]">
                  Rendert…
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap justify-center gap-1 rounded-lg border border-[#232B38] bg-[#0B0E12] p-1">
              {SLIDE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSlideId(opt.id)}
                  className={`min-h-[34px] rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                    opt.id === slideId
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#A3B1C6] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex w-full max-w-[300px] flex-col gap-2">
              <button
                type="button"
                onClick={handleDownloadTopicZip}
                disabled={Boolean(zipProgress)}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2 text-xs font-medium text-white hover:bg-[#B91C1C] disabled:opacity-60 whitespace-nowrap"
              >
                <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                Dieses Thema (6 PNG + TXT) als ZIP
              </button>
              <button
                type="button"
                onClick={handleDownloadCurrentPng}
                disabled={rendering}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-[#232B38] bg-[#0B0E12] px-4 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#3A465B] hover:text-white disabled:opacity-60 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Nur diese Grafik (PNG)
              </button>
            </div>
          </div>

          {/* Right: 100% Slide-Synced Script + Description + Hashtags */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#F87171]">
                    Sprechtext (100 % synchron) · {totalDuration}
                  </p>
                  <p className="text-[11px] text-[#7A889E]">
                    Exakt abgestimmt auf den Text der 6 PNG-Slides
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="inline-flex rounded-md border border-[#232B38] bg-[#12171F] p-0.5">
                    <button
                      type="button"
                      onClick={() => setScriptMode('slides')}
                      className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        scriptMode === 'slides'
                          ? 'bg-[#DC2626] text-white'
                          : 'text-[#A3B1C6] hover:text-white'
                      }`}
                    >
                      Je Slide
                    </button>
                    <button
                      type="button"
                      onClick={() => setScriptMode('clean')}
                      className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                        scriptMode === 'clean'
                          ? 'bg-[#DC2626] text-white'
                          : 'text-[#A3B1C6] hover:text-white'
                      }`}
                    >
                      Fließtext
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy('script', syncedFullText)}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[#232B38] bg-[#12171F] px-2.5 py-1 text-xs font-medium text-[#F1F5F9] hover:border-[#3A465B] whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'script' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F87171]" />
                        Kopiert
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Alle
                      </>
                    )}
                  </button>
                </div>
              </div>

              {scriptMode === 'slides' ? (
                <div className="mt-3 flex max-h-[320px] flex-col gap-2 overflow-y-auto pr-1">
                  {slideCues.map((cue) => {
                    const isCurrent = cue.slideId === slideId;
                    return (
                      <div
                        key={cue.slideId}
                        onClick={() => setSlideId(cue.slideId)}
                        className={`cursor-pointer rounded-lg border p-3 transition-colors ${
                          isCurrent
                            ? 'border-[#DC2626] bg-[#12171F]'
                            : 'border-[#232B38] bg-[#12171F]/40 hover:border-[#3A465B]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium text-[#F87171]">
                            {cue.file} · {cue.timing}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopy(`slide-${cue.slideId}`, cue.text);
                            }}
                            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-[#A3B1C6] hover:bg-[#171E28] hover:text-white whitespace-nowrap shrink-0"
                          >
                            {copiedField === `slide-${cue.slideId}` ? (
                              <>
                                <Check className="h-3 w-3 text-[#F87171]" />
                                Kopiert
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <p className="mt-1.5 text-xs leading-[1.6] text-[#CBD5E1]">
                          {cue.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-3 max-h-[320px] overflow-y-auto whitespace-pre-line pr-1 text-xs leading-[1.65] text-[#CBD5E1]">
                  {syncedFullText}
                </p>
              )}
            </div>

            {script && (
              <div className="rounded-xl border border-[#232B38] bg-[#0B0E12] p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#A3B1C6]">
                    Titel, Beschreibung &amp; Hashtags
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'meta',
                        `${script.title}\n\n${script.description}\n\n${script.hashtags}`
                      )
                    }
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#232B38] bg-[#12171F] px-2.5 py-1 text-xs font-medium text-[#F1F5F9] hover:border-[#3A465B] whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'meta' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F87171]" />
                        Kopiert
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Kopieren
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">
                  {script.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A3B1C6]">
                  {script.description}
                </p>
                <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-[#94A3B8]">
                  {script.hashtags}
                </p>
              </div>
            )}

            <p className="text-[11px] leading-relaxed text-[#7A889E]">
              Tipp: Öffnen jederzeit per Klick auf „Creator-Ecke“ ganz unten im Footer,
              per <span className="font-mono text-[#A3B1C6]">Strg + Umschalt + S</span>{' '}
              oder über <span className="font-mono text-[#A3B1C6]">#creator</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
