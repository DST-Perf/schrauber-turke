import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ImageOff, X } from 'lucide-react';
import {
  GALLERY_VEHICLES,
  type GalleryCategory,
  type GalleryVehicle,
} from '../data/siteContent';

type FilterOption = 'Alle' | GalleryCategory;

const FILTERS: FilterOption[] = [
  'Alle',
  'SUV & Langstrecke',
  'DST-Performance',
  'Klassiker & Transport',
];

export function VehicleGallery() {
  const [filter, setFilter] = useState<FilterOption>('Alle');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleVehicles: GalleryVehicle[] =
    filter === 'Alle'
      ? GALLERY_VEHICLES
      : GALLERY_VEHICLES.filter((item) => item.category === filter);

  const selectedVehicle =
    selectedIndex !== null ? visibleVehicles[selectedIndex] ?? null : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || visibleVehicles.length === 0) return null;
      return (prev - 1 + visibleVehicles.length) % visibleVehicles.length;
    });
  }, [visibleVehicles.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || visibleVehicles.length === 0) return null;
      return (prev + 1) % visibleVehicles.length;
    });
  }, [visibleVehicles.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <section id="galerie" className="border-b border-[#232B38] bg-[#12171F]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#A3B1C6]">Projekt-Galerie</p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              SUVs, Langstrecke und DST-Umbauten.
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#A3B1C6]">
              Aufnahmen aus Alltag, Bergtouren und Garage — von SUV &amp; Langstrecke bis
              DST-Performance.
            </p>
          </div>
        </div>

        <div className="mt-7 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:overflow-visible sm:px-0">
          <div
            role="tablist"
            aria-label="Fahrzeuge filtern"
            className="inline-flex min-w-max items-center gap-1 rounded-lg border border-[#232B38] bg-[#0B0E12] p-1 sm:min-w-0 sm:flex-wrap"
          >
            {FILTERS.map((option) => {
              const active = option === filter;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(option);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 sm:min-h-[40px] sm:text-sm ${
                    active ? 'bg-[#DC2626] text-white' : 'text-[#A3B1C6] hover:bg-[#171E28] hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleVehicles.map((vehicle, index) => (
            <article
              key={vehicle.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#232B38] bg-[#0B0E12] transition-colors duration-150 hover:border-[#3A465B]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="flex h-full flex-col text-left focus-visible:rounded-xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#232B38] bg-[#12171F]">
                  {!brokenImages[vehicle.id] ? (
                    <img
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [vehicle.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#7A889E]">
                      <ImageOff className="h-6 w-6" aria-hidden="true" />
                      <span className="text-xs">{vehicle.model}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#7A889E]">
                    {vehicle.category} · <span className="text-[#A3B1C6]">{vehicle.model}</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#F87171]">
                    {vehicle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#A3B1C6]">{vehicle.caption}</p>
                  <p className="mt-auto pt-4 text-[11px] text-[#64748B]">
                    Copyright by Schrauber-Türke
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedVehicle && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#232B38] bg-[#12171F] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative bg-[#0B0E12]">
              <img
                src={selectedVehicle.image}
                alt={selectedVehicle.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-full object-contain mx-auto"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Bildansicht schließen"
                className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0B0E12]/80 text-white hover:bg-[#0B0E12]"
              >
                <X className="h-5 w-5" />
              </button>

              {visibleVehicles.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Vorheriges Fahrzeugbild"
                    className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/15 bg-[#0B0E12]/80 text-white hover:bg-[#0B0E12]"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Nächstes Fahrzeugbild"
                    className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-white/15 bg-[#0B0E12]/80 text-white hover:bg-[#0B0E12]"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-[#A3B1C6]">
                  {selectedVehicle.category} · {selectedVehicle.model} · Copyright by Schrauber-Türke
                </p>
                <h3
                  id="gallery-dialog-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  {selectedVehicle.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-[1.6] text-[#A3B1C6]">
                  {selectedVehicle.caption}
                </p>
              </div>
              <p className="font-mono text-xs text-[#7A889E] tabular-nums whitespace-nowrap shrink-0">
                {selectedIndex + 1} / {visibleVehicles.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
