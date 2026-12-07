import { Fragment } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowDown, Calendar } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';
import HeroIntake from '@/components/HeroIntake';
import Stats from '@/components/Stats';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, '', t('homeTitle'), t('homeDescription'));
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');

  return (
    <>
      <section className="relative pt-40 pb-28 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 container-stripe opacity-40" />
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-rust/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber/10 rounded-full blur-[120px]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="rise">
              <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-md border border-rust/40 bg-rust/10">
                <span className="w-1.5 h-1.5 rounded-full bg-amber" />
                <span className="eyebrow text-amber">{t('badge')}</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-semibold text-paper leading-[1.05] mb-6 tracking-tight">
                {t('title1')}<br /><span className="text-rust-2">{t('title2')}</span>
              </h1>
              <p className="text-lg text-body max-w-xl mb-6 leading-relaxed">{t('subtitle')}</p>
              <p className="text-dim max-w-lg mb-4 leading-relaxed">{t('desc1')}</p>
              <p className="text-dim max-w-lg mb-6 leading-relaxed">{t('desc2')}</p>
              <div className="callout max-w-lg mb-10">{t('highlight')}</div>
              <div className="flex flex-col sm:flex-row gap-4 mb-14">
                <Link href="/contact" className="btn-rust px-7 py-3.5 rounded-md text-sm font-semibold text-white flex items-center justify-center gap-2">
                  <Calendar size={16} /><span>{t('demoBtn')}</span>
                </Link>
                <Link href="/#posicionamiento" className="px-7 py-3.5 rounded-md text-sm font-semibold text-body flex items-center justify-center gap-2 border border-line-strong hover:border-amber hover:text-amber transition">
                  <ArrowDown size={16} /><span>{t('featuresBtn')}</span>
                </Link>
              </div>
              <Stats />
            </div>
            <div className="flex flex-col w-full max-w-md mx-auto">
              <div className="hidden lg:flex justify-end pr-6 mb-3 relative z-0 pointer-events-none select-none" aria-hidden="true">
                <div className="balloon-rise">
                  <div className="balloon-float">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo-balloon.webp" alt="" width={154} height={200} draggable={false} className="h-[200px] w-auto" />
                  </div>
                </div>
              </div>
              <div className="rise floaty relative z-10" style={{ animationDelay: '.15s' }}>
                <HeroIntake />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="posicionamiento" className="py-28 border-t border-line relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-ledger/10 rounded-full blur-[130px]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-md border border-ledger/40 bg-ledger/10">
              <span className="w-1.5 h-1.5 rounded-full bg-ledger" />
              <span className="eyebrow text-ledger">{t('posLabel')}</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-paper tracking-tight mb-6 leading-tight">{t('posTitle')}</h2>
            <p className="text-dim leading-relaxed mb-3">{t('posP1')}</p>
            <p className="text-dim leading-relaxed mb-3">{t('posP2')}</p>
            <p className="text-dim leading-relaxed">{t('posP3')}</p>
          </div>
          <div className="panel rounded-2xl p-8 max-w-4xl mx-auto text-center">
            <div className="flex flex-wrap justify-center gap-2 font-mono text-xs mb-5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <Fragment key={n}>
                  <span className="px-3 py-1.5 rounded border border-line-strong text-dim">{t(`chain${n}` as 'chain1')}</span>
                </Fragment>
              ))}
            </div>
            <p className="font-display text-lg text-paper">{t('posClosing')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
