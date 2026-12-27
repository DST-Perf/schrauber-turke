import { IMAGES } from '../data/siteContent';

export function AboutNoticeSection() {
  return (
    <section
      id="hinweis"
      className="relative overflow-hidden border-b border-[#232B38] bg-[#0B0E12]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 select-none opacity-[0.07] lg:block"
      >
        <img
          src={IMAGES.logoHallBanner}
          alt=""
          className="h-full w-full object-contain mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0B0E12]/35 to-[#0B0E12]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="aspect-[4/5] overflow-hidden rounded-xl border border-[#232B38] bg-[#12171F]">
              <img
                src={IMAGES.portraitOldtimer}
                alt="Der Schrauber-Türke neben einem schwarzen Mercedes-Benz Oldtimer mit geöffneter Haube"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-6 aspect-[4/5] overflow-hidden rounded-xl border border-[#232B38] bg-[#12171F]">
              <img
                src={IMAGES.portraitWorkshop}
                alt="Der Schrauber-Türke bei der Arbeit an der Werkbank"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#F87171]">
              ÜBER MICH &amp; DIESES PROJEKT · EST. 2022
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-white leading-[1.12] sm:text-4xl">
              Der Schrauber-Türke
              <span className="mt-1 block text-[#CBD5E1]">
                Erfahrung aus der Garage.
              </span>
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-[1.72] text-[#A3B1C6] sm:text-base">
              <p>
                Hinter <span className="text-[#F1F5F9]">schrauber-turke.de</span> und{' '}
                <span className="text-[#F1F5F9]">dst-performance.de</span> steht{' '}
                <span className="text-[#F1F5F9]">Ayhan Karabulut</span>. Geschraubt wird schon
                viele Jahre länger — den Namen „Der Schrauber-Türke“ gibt es seit 2022.
              </p>
              <p>
                Im Fokus stehen ehrliche Praxiserfahrungen rund um Mercedes-Benz, besonders die
                Motoren OM642 und OM642LS. Alle Beiträge, Checklisten, Fahrzeugbilder und Videos
                dienen dem offenen Austausch unter Technikinteressierten.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 border-t border-[#232B38] pt-6">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#232B38] bg-[#14171A] sm:h-[72px] sm:w-[72px]">
                <img
                  src={IMAGES.logoHallBanner}
                  alt="Emblem Der Schrauber-Türke"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base font-semibold text-white">
                  Ayhan Karabulut
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#94A3B8]">
                  EST. 2022 · Bekannt aus der Halle &amp; YouTube
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
