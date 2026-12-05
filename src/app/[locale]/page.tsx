import { getTranslations, setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, '', t('homeTitle'), t('homeDescription'));
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Meta');
  return (
    <section className="relative pt-40 pb-28 min-h-screen">
      <div className="absolute inset-0 container-stripe opacity-40" />
      <div className="container mx-auto px-6 relative z-10 max-w-3xl">
        <h1 className="font-display text-5xl font-semibold text-paper leading-[1.05] mb-6 tracking-tight">{t('homeTitle')}</h1>
        <p className="text-lg text-body leading-relaxed">{t('homeDescription')}</p>
      </div>
    </section>
  );
}
