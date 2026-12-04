import React, { useState, useEffect } from 'react';
import { X, ArrowRight, MapPin } from 'lucide-react';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Meubles', href: '#meubles' },
  { label: 'Ateliers', href: '#ateliers' },
];

export function Header({ onOpenContact }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm pt-2.5 pb-2 px-3 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto border border-[#E3DCD2] bg-white px-4 sm:px-6 py-2.5 flex items-center justify-between">
        <Logo />

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5A4738] hover:text-[#A86519] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A86519] hover:bg-[#8F5412] text-white text-sm font-semibold px-4 py-2.5 transition-colors shadow-sm"
          >
            Contacter un atelier
          </button>
        </div>

        {/* Bouton Hamburger Mobile fidèle à la maquette */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="md:hidden p-2 -mr-1.5 rounded-lg text-[#3B2313] hover:bg-[#FAF7F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A86519]"
          aria-label="Ouvrir le menu"
          aria-expanded={menuOpen}
        >
          <svg
            width="26"
            height="20"
            viewBox="0 0 26 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <line x1="1.5" y1="2.5" x2="24.5" y2="2.5" stroke="#3B2313" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="1.5" y1="10" x2="24.5" y2="10" stroke="#3B2313" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="1.5" y1="17.5" x2="24.5" y2="17.5" stroke="#3B2313" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Menu Drawer Mobile */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-[#331E10]/40 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-[82%] max-w-xs bg-white shadow-2xl border-l border-[#E3DCD2] flex flex-col justify-between p-6 animate-drawer-in">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E3DCD2]">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg text-[#3B2313] hover:bg-[#FAF7F2] transition-colors"
                  aria-label="Fermer le menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2" aria-label="Menu mobile">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-3.5 rounded-xl text-[15px] font-semibold text-[#331E10] hover:bg-[#FAF7F2] hover:text-[#A86519] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#A86519]" />
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-[#E3DCD2]">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#A86519] hover:bg-[#8F5412] text-white font-semibold text-[15px] transition-colors shadow-sm"
                >
                  Demander un devis
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E3DCD2] text-xs text-[#6B5B4E] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#A86519] shrink-0" />
              <span>Menuisiers & ateliers partout au Sénégal</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
