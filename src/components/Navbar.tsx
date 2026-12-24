import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, OFFICIAL_CONTACT } from '../data/radisData';
import { RadisLogo } from './RadisLogo';

interface NavbarProps {
  onRequestConsultation: () => void;
}

export function Navbar({ onRequestConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0B1622]/96 backdrop-blur-md border-b border-[#C59D47]/25 shadow-lg shadow-black/20'
          : 'bg-[#0B1622]/55 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Logo & Single-line Name */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E0B85A] rounded-sm"
        >
          <RadisLogo className="w-11 h-11 transition-transform duration-300 group-hover:scale-105" />
          <span className="text-[15px] sm:text-base font-bold text-[#F1F5F9] tracking-tight whitespace-nowrap shrink-0">
            {OFFICIAL_CONTACT.brandShortName}
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-[13.5px] font-medium text-[#F1F5F9]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#E0B85A] after:absolute after:bottom-0 after:right-0 after:h-[1.5px] after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full focus:outline-none focus-visible:text-[#E0B85A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestConsultation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold text-[#0B1622] bg-gold-gradient hover:brightness-110 transition-all duration-200 whitespace-nowrap shrink-0 rounded-[3px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0B85A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1622]"
          >
            درخواست مشاوره
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F1F5F9] border border-[#C59D47]/35 rounded-[3px] hover:border-[#E0B85A] hover:text-[#E0B85A] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#070F18] border-t border-[#C59D47]/20 px-5 pt-4 pb-6 shadow-2xl">
          <nav aria-label="منوی موبایل" className="flex flex-col divide-y divide-white/8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[15px] font-medium text-[#F1F5F9]/90 hover:text-[#E0B85A] transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="w-1.5 h-1.5 rotate-45 border-t border-l border-[#C59D47]/60" aria-hidden="true" />
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onRequestConsultation();
            }}
            className="mt-5 w-full py-3 text-sm font-semibold text-[#0B1622] bg-gold-gradient rounded-[3px] cursor-pointer"
          >
            درخواست مشاوره
          </button>
        </div>
      )}
    </header>
  );
}
