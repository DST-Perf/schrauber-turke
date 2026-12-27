import { useState, useEffect } from 'react';
import { ArrowUpRight, Check, ChevronDown, RotateCcw, X } from 'lucide-react';
import {
  OM642_FAQS,
  OM642_GUIDES,
  type GuideCategory,
  type Om642Guide,
} from '../data/siteContent';

type FilterOption = 'Alle' | GuideCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'Alle',
  'Turbo & Ladedruck',
  'Öl & Unterdruck',
  'Kraftstoff & Injektoren',
  'Wartung & Getriebe',
];

const STORAGE_KEY = 'schrauber_turke_checklist_v1';

export function Om642Guides() {
  const [filter, setFilter] = useState<FilterOption>('Alle');
  const [activeGuide, setActiveGuide] = useState<Om642Guide | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(OM642_FAQS[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage quota or privacy restrictions
    }
  }, [checkedItems]);

  useEffect(() => {
    if (!activeGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGuide(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGuide]);

  const visibleGuides =
    filter === 'Alle'
      ? OM642_GUIDES
      : OM642_GUIDES.filter((guide) => guide.category === filter);

  const toggleCheck = (guideId: string, index: number) => {
    const key = `${guideId}-${index}`;
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetChecklistForGuide = (guide: Om642Guide) => {
    setCheckedItems((prev) => {
      const next = { ...prev };
      guide.checklist.forEach((_, idx) => {
        delete next[`${guide.id}-${idx}`];
      });
      return next;
    });
  };

  const countChecked = (guide: Om642Guide) =>
    guide.checklist.filter((_, idx) => Boolean(checkedItems[`${guide.id}-${idx}`])).length;

  return (
    <section id="om642" className="border-b border-[#232B38] bg-[#0B0E12]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#F87171]">
            OM642 &amp; OM642LS · PRAXISGUIDE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white leading-[1.12] sm:text-4xl">
            Typische Baustellen
            <span className="mt-1 block text-[#CBD5E1]">
              gezielt eingrenzen.
            </span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.68] text-[#A3B1C6] sm:text-base">
            Wähle einen Bereich aus, um Symptome, wahrscheinliche Ursache und eine abhakbare
            Checkliste für die Fehlersuche zu öffnen.
          </p>
        </div>

        {/* Clean single-row scrollable tab strip on phones; neat pill bar on tablet/desktop */}
        <div className="mt-7 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
          <div
            role="tablist"
            aria-label="OM642-Bereiche filtern"
            className="inline-flex min-w-max items-center gap-1 rounded-lg border border-[#232B38] bg-[#12171F] p-1 sm:min-w-0 sm:flex-wrap"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = option === filter;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 sm:min-h-[40px] sm:text-sm ${
                    active
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#A3B1C6] hover:bg-[#171E28] hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
          {visibleGuides.map((guide) => {
            const doneCount = countChecked(guide);
            return (
              <article
                key={guide.id}
                className="flex flex-col rounded-xl border border-[#232B38] bg-[#12171F] transition-colors duration-150 hover:border-[#3A465B]"
              >
                <button
                  type="button"
                  onClick={() => setActiveGuide(guide)}
                  className="flex h-full flex-col p-5 text-left sm:p-7 focus-visible:rounded-xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#A3B1C6]">
                      <span className="font-mono font-medium text-[#F87171]">{guide.code}.</span>
                      <span>{guide.category}</span>
                      <span className="text-[#475569]">·</span>
                      <span className="text-[#94A3B8]">Aufwand: {guide.difficulty}</span>
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7A889E]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug tracking-[-0.015em] text-white sm:mt-4 sm:text-2xl">
                    {guide.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[#A3B1C6] sm:mt-3">
                    {guide.summary}
                  </p>

                  <div className="mt-auto w-full pt-5 sm:pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#232B38] pt-3.5 text-xs sm:pt-4">
                      <span className="text-[#7A889E]">{guide.models}</span>
                      <span className="font-mono text-[#A3B1C6] tabular-nums whitespace-nowrap shrink-0">
                        Checkliste {doneCount}/{guide.checklist.length}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-16 border-t border-[#232B38] pt-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#A3B1C6]">Häufige Fragen</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white">
                OM642, OM642LS &amp; DST-Performance im Überblick.
              </h3>
            </div>

            <div className="divide-y divide-[#232B38] border-y border-[#232B38] lg:col-span-8">
              {OM642_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left text-base font-medium text-white transition-colors hover:text-[#F87171]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A3B1C6] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F87171]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm leading-[1.7] text-[#A3B1C6] max-w-2xl">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#232B38] bg-[#12171F] p-6 text-[#F1F5F9] shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#232B38] pb-5">
              <div>
                <p className="text-xs text-[#A3B1C6]">
                  {activeGuide.category} · {activeGuide.models} · Aufwand: {activeGuide.difficulty}
                </p>
                <h3
                  id="guide-dialog-title"
                  className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-white"
                >
                  {activeGuide.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Anleitung schließen"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#232B38] bg-[#0B0E12] text-[#A3B1C6] transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold text-white">Typische Symptome</h4>
                  <ul className="mt-2.5 space-y-1.5 text-sm leading-[1.6] text-[#A3B1C6]">
                    {activeGuide.symptoms.map((symptom) => (
                      <li key={symptom}>— {symptom}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white">Wahrscheinliche Ursache</h4>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#A3B1C6]">
                    {activeGuide.likelyCause}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#232B38] pt-5">
                <h4 className="text-sm font-semibold text-white">Vorgehen in der Praxis</h4>
                <ol className="mt-3 space-y-2.5 text-sm leading-[1.6] text-[#A3B1C6]">
                  {activeGuide.steps.map((step, index) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-mono text-xs font-medium text-[#F87171] tabular-nums pt-0.5 shrink-0">
                        0{index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-lg border border-[#232B38] bg-[#0B0E12] p-5">
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-sm font-semibold text-white">
                    Persönliche Checkliste ({countChecked(activeGuide)}/{activeGuide.checklist.length})
                  </h4>
                  {countChecked(activeGuide) > 0 && (
                    <button
                      type="button"
                      onClick={() => resetChecklistForGuide(activeGuide)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#A3B1C6] transition-colors hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zurücksetzen</span>
                    </button>
                  )}
                </div>

                <ul className="mt-3 space-y-2">
                  {activeGuide.checklist.map((item, idx) => {
                    const checked = Boolean(checkedItems[`${activeGuide.id}-${idx}`]);
                    return (
                      <li key={item}>
                        <button
                          type="button"
                          onClick={() => toggleCheck(activeGuide.id, idx)}
                          aria-pressed={checked}
                          className="flex w-full items-start gap-3 rounded-md py-1.5 text-left text-sm transition-colors hover:text-white"
                        >
                          <span
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              checked
                                ? 'border-[#DC2626] bg-[#DC2626] text-white'
                                : 'border-[#3A465B] bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                          </span>
                          <span
                            className={
                              checked
                                ? 'text-[#7A889E] line-through'
                                : 'text-[#F1F5F9]'
                            }
                          >
                            {item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="text-sm leading-[1.6] text-[#A3B1C6]">
                <span className="font-semibold text-[#F87171]">Praxis-Tipp:</span> {activeGuide.tip}
              </p>

              <p className="text-xs text-[#7A889E]">
                Hinweis: Persönliche Praxiserfahrungen ohne Gewähr. Sicherheitsrelevante Arbeiten
                nur mit passendem Werkzeug und Fachwissen durchführen.
              </p>
            </div>

            <div className="mt-7 flex justify-end border-t border-[#232B38] pt-5">
              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="min-h-[42px] rounded-lg bg-[#DC2626] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
