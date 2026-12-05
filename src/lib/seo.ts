import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from './site';

const HREFLANG: Record<string, string> = { pt: 'pt-BR', es: 'es', en: 'en', ko: 'ko' };

export function pageMetadata(locale: string, path: string, title: string, description: string): Metadata {
  const url = (l: string) => `/${l}/${path ? path + '/' : ''}`;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[HREFLANG[l]] = url(l);
  languages['x-default'] = url(routing.defaultLocale);
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: url(locale), languages },
    openGraph: { type: 'website', title, description, url: url(locale) },
    twitter: { card: 'summary', title, description },
  };
}
