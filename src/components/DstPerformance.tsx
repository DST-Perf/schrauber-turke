import { useState } from 'react';
import { Gauge } from 'lucide-react';
import { IMAGES, PERFORMANCE_PRINCIPLES } from '../data/siteContent';

export function DstPerformance() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="dst-performance" className="border-b border-[#232B38] bg-[#0B0E12]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[270px] overflow-hidden rounded-xl border border-[#232B38] bg-[#12171F] sm:min-h-[340px]">
              {!imgFailed ? (
                <img
                  src={IMAGES.w213Front}
                  alt="Schwarzer Mercedes-Benz W213 Frontansicht mit DST-Kennzeichen und DST Performance Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[270px] w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#12171F] to-[#1A222E] p-8 text-center">
                  <Gauge className="h-8 w-8 text-[#F87171]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">DST-Performance</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <img
                src={IMAGES.logoFull}
                alt="DST Performance powered by Der Schrauber-Türke"
                className="mb-6 h-14 w-auto max-w-[340px] object-contain object-left mix-blend-screen sm:h-16 sm:max-w-[400px] md:h-[72px]"
              />
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
                Optimierung mit Verstand statt Maximalzahlen.
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#A3B1C6]">
                Im Fokus stehen sauberes Ansprechverhalten, effizientes Fahren und stimmige Optik —
                entstanden aus echtem Anspruch an saubere Technik und langjähriger Erfahrung rund
                um Mercedes-Benz.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#232B38] pt-8 sm:grid-cols-2">
              {PERFORMANCE_PRINCIPLES.map((item) => (
                <div key={item.number} className="space-y-1.5">
                  <span className="font-mono text-xs font-medium text-[#F87171] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-[#A3B1C6]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
