import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BadgeCheck, FileSpreadsheet, BellRing, Boxes, FileSignature, FileText, Files, GitBranch, History, Layers, LifeBuoy, Receipt, ShieldCheck, Table, UserCheck } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, 'docs', t('docsTitle'), t('docsDescription'));
}

const MODULES = [
  { n: 1, icon: FileText, color: 'text-ledger', href: '/#declaraciones' },
  { n: 2, icon: Files, color: 'text-rust-2', href: '/#documentacion' },
  { n: 3, icon: Receipt, color: 'text-amber', href: '/#invoice' },
  { n: 4, icon: Layers, color: 'text-ledger', href: '/#bom' },
  { n: 5, icon: GitBranch, color: 'text-amber', href: '/#trazabilidad' },
  { n: 6, icon: Table, color: 'text-rust-2', href: '/#estados-cuenta' },
  { n: 7, icon: Boxes, color: 'text-amber', href: '/#inventario' },
  { n: 8, icon: BellRing, color: 'text-ledger', href: '/#alertas' },
  { n: 9, icon: FileSignature, color: 'text-rust-2', href: '/#reportes' },
  { n: 10, icon: UserCheck, color: 'text-amber', href: '/#control-humano' },
  { n: 11, icon: History, color: 'text-ledger', href: '/#auditoria' },
  { n: 12, icon: ShieldCheck, color: 'text-rust-2', href: '/#tecnologia' },
  { n: 13, icon: BadgeCheck, color: 'text-ledger', href: '/#certificados-origen' },
  { n: 14, icon: FileSpreadsheet, color: 'text-amber', href: '/#reportes-hojas' },
] as const;

export default async function DocsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Docs');
  return (
    <>
      <section className="relative pt-40 pb-14 overflow-x-clip">
        <div className="absolute inset-0 container-stripe opacity-40" />
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-amber/10 rounded-full blur-[130px]" />
        <div className="container mx-auto px-6 relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-md border border-amber/40 bg-amber/10">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" />
            <span className="eyebrow text-amber">{t('label')}</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-paper leading-[1.1] mb-6 tracking-tight">{t('title')}</h1>
          <p className="text-dim leading-relaxed">{t('desc')}</p>
        </div>
      </section>
      <section className="pb-28 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {MODULES.map((m) => (
              <Link key={m.n} href={m.href} className="doc-card">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <m.icon className={m.color} size={24} />
                  <span className="badge-soon">{t('soon')}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-paper mb-2">{t(`m${m.n}t` as 'm1t')}</h3>
                <p className="text-dim text-sm leading-relaxed">{t(`m${m.n}d` as 'm1d')}</p>
              </Link>
            ))}
          </div>
          <div className="panel rounded-2xl p-8 max-w-3xl mx-auto mt-14 text-center">
            <LifeBuoy size={24} className="text-amber mx-auto mb-4" />
            <p className="text-paper font-medium mb-2">{t('nfTitle')}</p>
            <p className="text-dim text-sm mb-6">{t('nfDesc')}</p>
            <Link href="/support" className="btn-rust inline-flex items-center gap-2 px-6 py-2.5 rounded-md text-sm font-semibold text-white">{t('nfCta')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
