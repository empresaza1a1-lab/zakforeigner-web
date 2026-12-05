import { Fragment } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { MessageCircle, Users } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, 'about', t('aboutTitle'), t('aboutDescription'));
}

const PRODUCTS = ['Zak Foreigner', 'Zak People', 'Zak Genesis', 'Zak Primigenia', 'Zak Mitzva'];

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('About');
  return (
    <>
      <section className="relative pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 container-stripe opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[300px] bg-rust/10 rounded-full blur-[130px]" />
        <div className="container mx-auto px-6 relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-md border border-rust/40 bg-rust/10">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />
            <span className="eyebrow text-amber">{t('label')}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-paper leading-[1.1] mb-6 tracking-tight">
            {t('title1')} <span className="text-rust-2">{t('title2')}</span>
          </h1>
          <p className="text-dim leading-relaxed">{t('subtitle')}</p>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="section-label mb-3">{t('phiLabel')}</div>
          <h2 className="font-display text-3xl font-semibold text-paper tracking-tight mb-6 leading-tight">{t('phiTitle')}</h2>
          <p className="text-dim mb-3 leading-relaxed">{t('phiP1')}</p>
          <p className="text-dim mb-8 leading-relaxed">{t('phiP2')}</p>
          <div className="panel rounded-2xl p-8">
            <div className="flow-chain mb-6">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <Fragment key={n}>
                  <span className={`flow-node ${n === 5 || n === 6 ? 'hl' : ''}`}>{t(`n${n}` as 'n1')}</span>
                  {n < 7 && <span className="flow-arrow">→</span>}
                </Fragment>
              ))}
            </div>
            <div className="callout">{t('phiClosing')}</div>
          </div>
        </div>
      </section>

      <section className="pb-24 border-t border-line pt-20 relative z-10">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="section-label mb-3">{t('ecoLabel')}</div>
            <h2 className="font-display text-3xl font-semibold text-paper tracking-tight mb-6 leading-tight">{t('ecoTitle')}</h2>
            <p className="text-dim leading-relaxed">{t('ecoDesc')}</p>
          </div>
          <div className="panel rounded-2xl p-7">
            {PRODUCTS.map((name, i) => (
              <div key={name} className={`py-3 ${i > 0 ? 'border-t border-line' : ''}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === 0 ? 'bg-rust-2' : 'bg-faint'}`} />
                  <span className={`font-mono text-sm ${i === 0 ? 'font-semibold text-paper' : 'text-body'}`}>{name}</span>
                </div>
                <p className="text-xs text-dim pl-3.5 leading-relaxed">{t(`eco${i + 1}` as 'eco1')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 border-t border-line pt-20 relative z-10">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <div className="stamp inline-block text-xs px-4 py-2 mb-6">CERTIFICADO DE ORIGEM · BRASIL</div>
          <h2 className="font-display text-3xl font-semibold text-paper tracking-tight mb-6 leading-tight">
            {t('brTitle1')} <span className="text-rust-2">{t('brTitle2')}</span>
          </h2>
          <p className="text-dim leading-relaxed">{t('brDesc')}</p>
        </div>
      </section>

      <section className="pb-28 border-t border-line pt-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="panel rounded-2xl p-10 max-w-2xl mx-auto text-center">
            <Users size={28} className="text-ledger mx-auto mb-5" />
            <div className="section-label mb-3">{t('teamLabel')}</div>
            <h2 className="font-display text-2xl font-semibold text-paper tracking-tight mb-4">{t('teamTitle')}</h2>
            <p className="text-dim leading-relaxed mb-7">{t('teamDesc')}</p>
            <Link href="/contact" className="btn-rust inline-flex items-center gap-2 px-7 py-3 rounded-md text-sm font-semibold text-white">
              <MessageCircle size={16} /><span>{t('teamCta')}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
