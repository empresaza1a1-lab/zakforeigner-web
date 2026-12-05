'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { ChevronDown, Globe } from 'lucide-react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

const LABELS = {
  pt: { flag: '🇧🇷', name: 'Português', short: 'PT' },
  es: { flag: '🇪🇸', name: 'Español', short: 'ES' },
  en: { flag: '🇺🇸', name: 'English', short: 'EN' },
  ko: { flag: '🇰🇷', name: '한국어', short: 'KO' },
} as const;

export default function LanguageSwitcher() {
  const locale = useLocale() as keyof typeof LABELS;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button type="button" className="lang-button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Globe size={14} />
        <span>{LABELS[locale].short}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <div className="lang-dropdown">
          {routing.locales.map((l) => (
            <button
              key={l}
              type="button"
              className={`lang-option ${l === locale ? 'active' : ''}`}
              onClick={() => {
                router.replace(pathname, { locale: l });
                setOpen(false);
              }}
            >
              <span>{LABELS[l].flag}</span>
              <span>{LABELS[l].name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
