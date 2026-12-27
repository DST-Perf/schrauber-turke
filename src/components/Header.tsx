import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES } from '../data/siteContent';

const NAV_LINKS = [
  { href: '#galerie', label: 'Fahrzeuge' },
  { href: '#om642', label: 'OM642-Guide' },
  { href: '#erklaerungen', label: 'Technik erklärt' },
  { href: '#dst-performance', label: 'DST-Performance' },
  { href: '#videos', label: 'Videos' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#232B38] bg-[#0B0E12]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-8">
        <a
          href="#start"
          aria-label="Der Schrauber-Türke Startseite"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <img
            src={IMAGES.logoHallBanner}
            alt="Der Schrauber-Türke Emblem"
            className="h-9 w-9 rounded-lg border border-[#232B38] object-cover sm:h-10 sm:w-10"
          />
          <span className="font-display text-base font-bold tracking-[-0.02em] text-white sm:text-lg">
            Schrauber-Türke
          </span>
        </a>

        <nav
          aria-label="Hauptnavigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#A3B1C6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#DC2626] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#kontakt"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
          >
            Kontakt
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#232B38] bg-[#12171F] text-[#F1F5F9] transition-colors hover:bg-[#171E28]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[#232B38] bg-[#12171F] px-5 py-4 sm:px-8"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#232B38]/70 text-base font-medium text-[#F1F5F9] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-[#DC2626] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#B91C1C]"
            >
              Kontakt
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
