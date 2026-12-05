import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Clock, LifeBuoy, MapPin, Mail, PencilLine, SlidersHorizontal } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, 'contact', t('contactTitle'), t('contactDescription'));
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Contact');
  const steps = [
    { icon: PencilLine, color: 'text-rust-2', bg: 'bg-rust/15', text: t('step1') },
    { icon: Clock, color: 'text-amber', bg: 'bg-amber/15', text: t('step2') },
    { icon: SlidersHorizontal, color: 'text-ledger', bg: 'bg-ledger/15', text: t('step3') },
  ];

  return (
    <>
      <section className="relative pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 container-stripe opacity-40" />
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-rust/10 rounded-full blur-[120px]" />
        <div className="container mx-auto px-6 relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-md border border-rust/40 bg-rust/10">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />
            <span className="eyebrow text-amber">{t('label')}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-paper leading-[1.1] mb-6 tracking-tight">{t('title')}</h1>
          <p className="text-dim leading-relaxed mb-3 max-w-xl">{t('desc1')}</p>
          <p className="text-dim leading-relaxed max-w-xl">{t('desc2')}</p>
        </div>
      </section>

      <section className="pb-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {steps.map((s) => (
              <div key={s.text} className="panel rounded-2xl p-6 text-center">
                <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center mx-auto mb-4`}>
                  <s.icon className={s.color} size={20} />
                </div>
                <p className="text-paper font-medium text-sm">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto items-start">
            <div className="lg:col-span-2 lg:pt-4">
              <div className="stamp inline-block text-xs px-4 py-2 mb-6">{t('stamp')}</div>
              <div className="space-y-4 text-sm text-dim">
                <div className="flex items-center gap-3"><Mail size={16} className="text-faint shrink-0" /><span>{t('channels')}</span></div>
                <div className="flex items-center gap-3"><MapPin size={16} className="text-faint shrink-0" /><span>{t('origin')}</span></div>
                <div className="flex items-center gap-3"><LifeBuoy size={16} className="text-faint shrink-0" /><Link href="/support" className="hover:text-amber transition">{t('supportLink')}</Link></div>
              </div>
            </div>
            <div className="lg:col-span-3 panel-strong rounded-2xl p-9">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
