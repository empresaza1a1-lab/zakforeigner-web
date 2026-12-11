import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const PAGES = ['', 'contact', 'docs', 'support', 'about'];
const HREFLANG: Record<string, string> = { pt: 'pt-BR', es: 'es', en: 'en', ko: 'ko' };

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string, page: string) => `${SITE_URL}/${locale}/${page ? page + '/' : ''}`;
  return PAGES.flatMap((page) =>
    routing.locales.map((locale) => {
      const languages: Record<string, string> = {};
      for (const l of routing.locales) languages[HREFLANG[l]] = url(l, page);
      languages['x-default'] = url(routing.defaultLocale, page);
      return { url: url(locale, page), alternates: { languages } };
    }),
  );
}
