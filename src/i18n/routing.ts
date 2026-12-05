import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt', 'es', 'en', 'ko'],
  defaultLocale: 'pt',
  localePrefix: 'always',
});
