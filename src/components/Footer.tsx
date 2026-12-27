import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { IMAGES } from '../data/siteContent';

type LegalDoc = 'hinweis' | 'datenschutz' | null;

export function Footer({ onOpenCreator }: { onOpenCreator?: () => void }) {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!legalDoc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalDoc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDoc]);

  return (
    <footer className="border-t border-[#232B38] bg-[#0B0E12] text-[#A3B1C6]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#start"
            aria-label="DST — Der Schrauber-Türke Startseite"
            className="inline-flex items-center shrink-0"
          >
            <img
              src={IMAGES.logoCompact}
              alt="DST Der Schrauber-Türke"
              className="h-5 w-auto object-contain mix-blend-screen"
            />
          </a>
          <span className="text-xs text-[#7A889E]">
            © 2026 schrauber-turke.de &amp; dst-performance.de · Der Schrauber-Türke · EST. 2022
          </span>
        </div>

        <nav
          aria-label="Footer-Navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[#A3B1C6] sm:gap-6"
        >
          <a href="#om642" className="hover:text-white transition-colors">
            OM642-Guide
          </a>
          <a href="/themen/" className="hover:text-white transition-colors">
            Themen-Index
          </a>
          <a href="#dst-performance" className="hover:text-white transition-colors">
            DST-Performance
          </a>
          <a href="#videos" className="hover:text-white transition-colors">
            Videos
          </a>
          <a
            href="https://www.youtube.com/@Schrauber-turke"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            YouTube
          </a>
          <a
            href="https://www.tiktok.com/@schrauber_turke"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            TikTok
          </a>
          <a
            href="https://www.instagram.com/schrauber_turke/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <button
            type="button"
            onClick={() => setLegalDoc('hinweis')}
            className="hover:text-white transition-colors"
          >
            Rechtlicher Hinweis
          </button>
          <button
            type="button"
            onClick={() => setLegalDoc('datenschutz')}
            className="hover:text-white transition-colors"
          >
            Datenschutz
          </button>
          {onOpenCreator && (
            <button
              type="button"
              onClick={onOpenCreator}
              className="text-[#475569] hover:text-[#94A3B8] transition-colors"
            >
              Creator-Ecke
            </button>
          )}
        </nav>
      </div>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[#232B38] bg-[#12171F] p-6 text-[#F1F5F9] shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#232B38] pb-4">
              <h3
                id="legal-dialog-title"
                className="font-display text-xl font-bold text-white"
              >
                {legalDoc === 'hinweis'
                  ? 'Rechtlicher Hinweis'
                  : 'Datenschutz'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Hinweis schließen"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#232B38] bg-[#0B0E12] text-[#A3B1C6] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {legalDoc === 'hinweis' ? (
              <div className="mt-4 space-y-3 text-sm leading-[1.65] text-[#A3B1C6]">
                <p>
                  schrauber-turke.de und dst-performance.de (Der Schrauber-Türke, EST. 2022)
                  werden von Ayhan Karabulut als privates, nicht-gewerbliches Projekt betrieben.
                </p>
                <p>
                  Es werden derzeit keine gewerblichen Dienstleistungen angeboten. Alle Bilder,
                  Schnittbilder und Diagramme: Copyright by Schrauber-Türke. Kontakt:
                  info@schrauber-turke.de.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-[1.65] text-[#A3B1C6]">
                <p>
                  Abgehakte Punkte in den OM642-Checklisten werden ausschließlich lokal in deinem
                  Browser gespeichert und nicht übertragen.
                </p>
                <p>
                  Eingaben im Kontaktformular bleiben in dieser Vorschau lokal und werden nicht an
                  einen Server übermittelt. Vor dem Livegang wird deine bestehende
                  Datenschutzerklärung hier ergänzt.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-[#232B38] pt-4">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="min-h-[40px] rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white hover:bg-[#B91C1C]"
              >
                Verstanden
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
