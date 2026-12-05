'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';

const LINKS = [
  { key: 'platform', href: '/#posicionamiento' },
  { key: 'bom', href: '/#bom' },
  { key: 'alerts', href: '/#alertas' },
  { key: 'docs', href: '/docs' },
  { key: 'support', href: '/support' },
  { key: 'about', href: '/about' },
] as const;

export default function Header() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed w-full z-50 backdrop-blur-xl border-b border-line transition-all"
      style={{ background: scrolled ? 'rgba(10,14,20,0.92)' : 'rgba(10,14,20,0.75)' }}
    >
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" aria-label="ZakForeigner"><Logo /></Link>
        <div className="hidden md:flex gap-7 text-sm font-medium items-center text-dim">
          {LINKS.map((l) => (
            <Link key={l.key} href={l.href} className={`nav-link ${pathname === l.href ? 'active' : ''}`}>
              {t(l.key)}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link href="/contact" className="btn-rust hidden sm:inline-block px-5 py-2 rounded-md text-sm font-semibold text-white">
            {t('demo')}
          </Link>
          <button type="button" className="md:hidden text-paper" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="md:hidden border-t border-line" style={{ background: 'rgba(10,14,20,0.97)' }}>
          <div className="container mx-auto px-6 py-3 flex flex-col text-sm font-medium text-dim">
            {[...LINKS, { key: 'demo', href: '/contact' }].map((l) => (
              <Link key={l.key} href={l.href} className="py-3 border-b border-line last:border-0" onClick={() => setMenuOpen(false)}>
                {t(l.key as 'demo')}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
