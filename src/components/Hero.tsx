import { useState } from 'react';
import { ArrowRight, Wrench } from 'lucide-react';
import { IMAGES, OVERVIEW_POINTS } from '../data/siteContent';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="start" className="border-b border-[#232B38] bg-[#0B0E12]">
      {/* Widescreen DST Banner — unique focal point with zero header duplication */}
      <div className="border-b border-[#232B38] bg-[#05070A]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-8 sm:py-6">
          <img
            src={IMAGES.logoCompact}
            alt="DST — Der Schrauber-Türke"
            className="h-9 w-auto max-w-full object-contain object-left mix-blend-screen sm:h-12 md:h-14"
          />
          <div className="text-left sm:text-right shrink-0">
            <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#F87171] sm:text-xs">
              EST. 2022 · DER SCHRAUBER-TÜRKE
            </p>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              schrauber-turke.de · dst-performance.de
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1
                className="font-display font-bold tracking-[-0.025em] text-white leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.35rem)' }}
              >
                Praxiswissen für OM642, OM642LS und echte Mercedes-Projekte.
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.68] text-[#A3B1C6] sm:mt-6 sm:text-lg">
                Ehrliche Fehlersuche, SUV- und Langstrecken-Vorbereitung, optisch aufgewertete
                Umbauten unter DST-Performance sowie Videos direkt aus der Garage.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 sm:mt-9 sm:gap-6">
              <a
                href="#galerie"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0 sm:px-6 sm:py-3"
              >
                <span>Fahrzeuge ansehen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#om642"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#F1F5F9] underline decoration-[#7A889E] underline-offset-4 transition-colors duration-150 hover:decoration-[#F87171] hover:text-white whitespace-nowrap shrink-0"
              >
                Zum OM642-Guide
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#232B38] bg-[#12171F] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imgFailed ? (
                <img
                  src={IMAGES.heroG63}
                  alt="Mattschwarzer Mercedes-AMG G63 bei Regen auf Kopfsteinpflaster bei Nacht"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#12171F] to-[#1A222E] p-8 text-center">
                  <Wrench className="h-8 w-8 text-[#F87171]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">Der Schrauber-Türke</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#232B38] pt-8 sm:mt-14">
          <dl className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4 lg:gap-10">
            {OVERVIEW_POINTS.map((point) => (
              <div key={point.code} className="space-y-1">
                <dt className="font-mono text-lg font-medium tracking-[-0.02em] text-[#F87171] tabular-nums sm:text-2xl">
                  {point.code}
                </dt>
                <dd className="text-sm font-semibold text-[#F1F5F9]">{point.label}</dd>
                <dd className="text-xs leading-relaxed text-[#7A889E]">{point.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
