import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ChevronDown, Mail, MessageCircle, MessageSquare, Phone, Send } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, 'support', t('supportTitle'), t('supportDescription'));
}

const CHANNELS = [
  { n: 1, icon: Mail, color: 'text-rust-2' },
  { n: 2, icon: Phone, color: 'text-amber' },
  { n: 3, icon: MessageCircle, color: 'text-ledger' },
  { n: 4, icon: MessageSquare, color: 'text-rust-2' },
] as const;

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Support');
  return (
    <>
      <section className="relative pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 container-stripe opacity-40" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-ledger/10 rounded-full blur-[120px]" />
        <div className="container mx-auto px-6 relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-md border border-ledger/40 bg-ledger/10">
            <span className="w-1.5 h-1.5 rounded-full bg-ledger" />
            <span className="eyebrow text-ledger">{t('label')}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-paper leading-[1.1] mb-6 tracking-tight">{t('title')}</h1>
          <p className="text-dim leading-relaxed">{t('desc')}</p>
        </div>
      </section>
      <section className="pb-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {CHANNELS.map((c) => (
              <div key={c.n} className="channel-card text-center">
                <c.icon size={24} className={`${c.color} mx-auto mb-3`} />
                <p className="text-paper font-medium text-sm">{t(`ch${c.n}` as 'ch1')}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/contact" className="btn-rust inline-flex items-center gap-2 px-7 py-3 rounded-md text-sm font-semibold text-white">
              <Send size={16} /><span>{t('cta')}</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="pb-28 border-t border-line pt-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="section-label mb-3">{t('faqLabel')}</div>
            <h2 className="font-display text-3xl font-semibold text-paper tracking-tight mb-10">{t('faqTitle')}</h2>
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <details key={n} className="faq-item" open={n === 1}>
                <summary><span>{t(`q${n}` as 'q1')}</span><ChevronDown size={16} className="chev" /></summary>
                <div className="faq-answer">
                  {t(`a${n}` as 'a1')}
                  {n === 7 && <> <Link href="/docs" className="text-amber hover:underline">{t('a7Link')}</Link></>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
