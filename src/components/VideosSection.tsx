import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { IMAGES, SOCIAL_LINKS, VIDEO_ENTRIES } from '../data/siteContent';

export function VideosSection() {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  return (
    <section id="videos" className="border-b border-[#232B38] bg-[#12171F]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#A3B1C6]">
              Videos &amp; Kanäle · Der Schrauber-Türke
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Schrauber-Projekte verständlich dokumentiert.
            </h2>
          </div>

          <a
            href="https://www.youtube.com/@Schrauber-turke"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#F87171] underline decoration-[#F87171]/40 underline-offset-4 transition-colors hover:decoration-[#F87171] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>YouTube @Schrauber-turke öffnen</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-[#232B38] bg-[#0B0E12]">
          <div className="flex flex-col sm:flex-row sm:items-center">
            <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-[#14171A] sm:h-[260px] sm:w-[260px] md:h-[280px] md:w-[280px]">
              <img
                src={IMAGES.logoHallBanner}
                alt="Offizielles Der Schrauber-Türke Logo aus der Halle und den YouTube-Videos"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-1 flex-col justify-center gap-3 p-6 sm:p-8 md:p-10">
              <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#F87171]">
                @SCHRAUBER-TURKE · EST. 2022 · HALLE &amp; YOUTUBE
              </p>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-[1.75rem]">
                Wiedererkennbar aus der Halle und jedem Video.
              </h3>
              <p className="max-w-xl text-sm leading-[1.65] text-[#A3B1C6]">
                Das offizielle Schrauber-Türke-Emblem hängt als Hintergrund direkt in der Garage
                und begleitet jedes YouTube-Video — echte Handarbeit rund um Mercedes, OM642 und
                Praxis-Technik.
              </p>
              <div className="pt-2">
                <a
                  href="https://www.youtube.com/@Schrauber-turke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#B91C1C]"
                >
                  <span>Zum YouTube-Kanal</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {VIDEO_ENTRIES.map((video) => {
            const showImage = Boolean(video.image) && !brokenImages[video.id];

            return (
              <article
                key={video.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#232B38] bg-[#0B0E12] transition-colors duration-150 hover:border-[#3A465B]"
              >
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col"
                >
                  {showImage && video.image && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#232B38] bg-[#0B0E12]">
                      <img
                        src={video.image}
                        alt={video.imageAlt ?? video.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [video.id]: true }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0E12]/85 text-[#F87171]">
                        <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-4 text-xs text-[#7A889E]">
                      <span>
                        {video.topic} ·{' '}
                        <span className="font-mono text-[#A3B1C6]">{video.engine}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#7A889E] transition-colors group-hover:text-[#F87171]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] text-white transition-colors group-hover:text-[#F87171]">
                      {video.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.65] text-[#A3B1C6]">
                      {video.description}
                    </p>

                    <div className="mt-auto w-full pt-5">
                      <span className="inline-flex w-full items-center gap-2 border-t border-[#232B38] pt-3.5 text-xs font-medium text-[#F1F5F9]">
                        Auf YouTube ansehen
                      </span>
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 border-t border-[#232B38] pt-8 sm:grid-cols-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-lg border border-[#232B38] bg-[#0B0E12] px-5 py-4 transition-colors duration-150 hover:border-[#3A465B]"
            >
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-[#F87171] transition-colors">
                  {link.platform}
                </p>
                <p className="mt-0.5 font-mono text-xs text-[#A3B1C6]">{link.handle}</p>
                <p className="mt-1 text-xs text-[#7A889E]">{link.note}</p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#7A889E] group-hover:text-[#F87171] transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
