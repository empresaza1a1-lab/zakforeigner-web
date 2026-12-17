import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowDown, ArrowRight, BellRing, Boxes, Calendar, FileSignature, FileText, Files, GitBranch,
  History, Layers, Lock, Receipt, ShieldCheck, Table, UserCheck, PenLine,
  BadgeCheck, FileSpreadsheet, FileDown,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/seo';
import Stats from '@/components/Stats';
import AppWindow from '@/components/AppWindow';
import TraceRoute from '@/components/TraceRoute';
import Showcase from '@/components/Showcase';
import { BROCHURE_URL } from '@/lib/site';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(locale, '', t('homeTitle'), t('homeDescription'));
}

// Módulos: los ids coinciden con los enlaces de Documentación y del menú.
const MODULES = [
  { n: 1, id: 'declaraciones', icon: FileText, tint: 'bg-sky/10 text-sky', cls: 'md:col-span-2', big: true },
  { n: 2, id: 'documentacion', icon: Files, tint: 'bg-rust/10 text-rust', cls: '' },
  { n: 3, id: 'invoice', icon: Receipt, tint: 'bg-sun/20 text-amber', cls: '' },
  { n: 13, id: 'certificados-origen', icon: BadgeCheck, tint: 'bg-sky/10 text-sky', cls: 'md:col-span-2', big: true },
  { n: 4, id: 'bom', icon: Layers, tint: 'bg-leaf/10 text-leaf', cls: 'md:col-span-2', accent: true },
  { n: 5, id: 'trazabilidad', icon: GitBranch, tint: 'bg-sky/10 text-sky', cls: '' },
  { n: 6, id: 'estados-cuenta', icon: Table, tint: 'bg-rust/10 text-rust', cls: '' },
  { n: 7, id: 'inventario', icon: Boxes, tint: 'bg-sun/20 text-amber', cls: '' },
  { n: 8, id: 'alertas', icon: BellRing, tint: 'bg-leaf/10 text-leaf', cls: '' },
  { n: 9, id: 'reportes', icon: FileSignature, tint: 'bg-sky/10 text-sky', cls: 'md:col-span-2' },
  { n: 10, id: 'control-humano', icon: UserCheck, tint: 'bg-rust/10 text-rust', cls: '' },
  { n: 11, id: 'auditoria', icon: History, tint: 'bg-sun/20 text-amber', cls: '' },
  { n: 12, id: 'tecnologia', icon: ShieldCheck, tint: 'bg-leaf/10 text-leaf', cls: 'md:col-span-2' },
  { n: 14, id: 'reportes-hojas', icon: FileSpreadsheet, tint: 'bg-sun/20 text-amber', cls: 'md:col-span-2', accent: true },
] as const;

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');
  const d = await getTranslations('Docs');
  const a = await getTranslations('About');
  const nav = await getTranslations('Nav');
  const c = await getTranslations('Contact');

  const chain = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => t(`chain${n}` as 'chain1'));

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative pt-36 pb-24 lg:min-h-screen flex items-center overflow-x-clip">
        <div className="absolute -top-24 right-[-120px] w-[520px] h-[520px] rounded-full bg-sky/15 blur-[110px]" />
        <div className="absolute bottom-[-80px] left-[-120px] w-[460px] h-[460px] rounded-full bg-sun/20 blur-[110px]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12 items-center">
            <div className="rise">
              <div className="glass inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-rust-2" />
                <span className="eyebrow text-dim">{t('badge')}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-paper leading-[1.06] mb-6 tracking-tight">
                {t('title1')}<br /><span className="text-gradient">{t('title2')}</span>
              </h1>
              <p className="text-lg text-body max-w-xl mb-5 leading-relaxed">{t('subtitle')}</p>
              <p className="text-dim max-w-xl mb-6 leading-relaxed">{t('desc1')}</p>
              <div className="callout max-w-xl mb-9">{t('highlight')}</div>
              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <Link href="/contact" className="btn-rust px-7 py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2">
                  <Calendar size={16} /><span>{t('demoBtn')}</span>
                </Link>
                <Link href="/#posicionamiento" className="btn-ghost px-7 py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2">
                  <ArrowDown size={16} /><span>{t('featuresBtn')}</span>
                </Link>
              </div>
              <Stats />
            </div>

            <div className="relative w-full max-w-xl mx-auto lg:mx-0 lg:ml-auto pt-28 sm:pt-36">
              {/* Globo */}
              <div className="absolute top-0 right-6 sm:right-10 z-0 pointer-events-none select-none" aria-hidden="true">
                <div className="balloon-rise">
                  <div className="balloon-float">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/logo-balloon.webp" alt="" width={154} height={200} draggable={false} className="h-[130px] sm:h-[165px] w-auto" />
                  </div>
                </div>
              </div>

              {/* Ventana de la app */}
              <div className="rise relative z-10" style={{ animationDelay: '.15s' }}>
                <AppWindow />
                <div className="glass-strong floaty absolute left-0 sm:-left-6 -top-[5.5rem] sm:-top-[8rem] rounded-2xl px-4 py-3 flex items-center gap-3">
                  <span className="bento-icon bg-leaf/15 text-leaf !w-9 !h-9"><Lock size={16} /></span>
                  <span className="leading-tight">
                    <span className="block text-[.68rem] text-faint font-mono">{t('encryption')}</span>
                    <span className="block text-sm font-bold text-paper font-display">AES-256 ✓</span>
                  </span>
                </div>
                <div className="glass-strong floaty-slow absolute -right-2 sm:-right-6 bottom-[-22px] rounded-2xl px-4 py-3 flex items-center gap-3" style={{ animationDelay: '1.2s' }}>
                  <span className="bento-icon bg-sky/15 text-sky !w-9 !h-9"><PenLine size={16} /></span>
                  <span className="leading-tight">
                    <span className="block text-[.68rem] text-faint font-mono">{t('signature')}</span>
                    <span className="block text-sm font-bold text-paper font-display">{t('recordLock')} ✓</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── POSICIONAMIENTO + RUTA ───────── */}
      <section id="posicionamiento" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border border-sky/30 bg-sky/10">
              <span className="w-1.5 h-1.5 rounded-full bg-sky" />
              <span className="eyebrow text-ledger">{t('posLabel')}</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-paper tracking-tight leading-tight">{t('posTitle')}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-14">
            {(['posP1', 'posP2', 'posP3'] as const).map((k, i) => (
              <div key={k} className="panel rounded-2xl p-6">
                <div className="font-display text-3xl font-extrabold text-gradient mb-3">0{i + 1}</div>
                <p className="text-dim leading-relaxed text-[.95rem]">{t(k)}</p>
              </div>
            ))}
          </div>

          <div className="panel rounded-3xl p-6 md:p-10 max-w-5xl mx-auto">
            <TraceRoute labels={chain}>
              <p className="text-dim leading-relaxed max-w-2xl mx-auto text-center mt-10 mb-5 text-[.95rem]">{t('desc2')}</p>
              <p className="font-display text-xl text-paper text-center font-bold">{t('posClosing')}</p>
            </TraceRoute>
          </div>
        </div>
      </section>

      {/* ───────── MÓDULOS ───────── */}
      <section id="plataforma" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <div className="rainbow-line w-20 mb-6" />
              <div className="eyebrow text-faint mb-3">{d('label')}</div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-paper tracking-tight leading-tight">{d('title')}</h2>
            </div>
            <Link href="/docs" className="inline-flex items-center gap-2 text-sm font-semibold text-rust hover:gap-3 transition-all">
              {nav('docs')} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {MODULES.map((m) => {
              const Icon = m.icon;
              const big = 'big' in m && m.big;
              const accent = 'accent' in m && m.accent;
              return (
                <Link
                  key={m.n}
                  id={m.id}
                  href="/docs"
                  className={`bento-tile group ${m.cls} `}
                  style={accent ? { background: 'linear-gradient(135deg,#fff 40%,rgba(23,166,115,0.10))' } : big ? { background: 'linear-gradient(160deg,#fff 45%,rgba(43,123,228,0.10))' } : undefined}
                >
                  <span className={`bento-icon ${m.tint} ${''} `}><Icon size={18} /></span>
                  <div className="mt-5">
                    <h3 className={`font-display font-bold text-paper mb-2 leading-snug ${big ? 'text-xl' : 'text-[1.05rem]'}`}>{d(`m${m.n}t` as 'm1t')}</h3>
                    <p className={`text-dim leading-relaxed ${'text-sm'}`}>{d(`m${m.n}d` as 'm1d')}</p>
                  </div>
                  <ArrowRight size={16} className="absolute top-5 right-5 text-faint opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── CAPTURAS DE LA APP ───────── */}
      <section id="capturas" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="rainbow-line w-20 mb-6 mx-auto" />
            <div className="eyebrow text-faint mb-3">{t('showLabel')}</div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-paper tracking-tight leading-tight mb-4">{t('showTitle')}</h2>
            <p className="text-dim leading-relaxed">{t('showDesc')}</p>
          </div>
          <Showcase />
        </div>
      </section>

      {/* ───────── FILOSOFÍA (vidrio) ───────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-10 left-[8%] w-[380px] h-[380px] rounded-full bg-rust-2/20 blur-[100px]" />
        <div className="absolute bottom-0 right-[8%] w-[420px] h-[420px] rounded-full bg-sky/20 blur-[110px]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="glass-strong rounded-[28px] max-w-4xl mx-auto px-8 py-12 md:px-14 md:py-16 text-center">
            <div className="eyebrow text-rust mb-5">{a('phiLabel')}</div>
            <h2 className="font-display text-3xl md:text-[2.6rem] font-extrabold text-paper tracking-tight leading-tight mb-6">{a('phiTitle')}</h2>
            <p className="text-body leading-relaxed max-w-2xl mx-auto mb-8">{a('phiP1')}</p>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-rust hover:gap-3 transition-all">
              {nav('about')} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── BROCHURE ───────── */}
      <section id="brochure" className="pt-4 pb-16 relative">
        <div className="container mx-auto px-6">
          <div className="panel rounded-3xl max-w-5xl mx-auto px-8 py-10 md:px-12 flex flex-col md:flex-row items-center gap-6 md:gap-10 text-center md:text-left">
            <span className="bento-icon bg-rust/10 text-rust !w-14 !h-14 shrink-0"><FileDown size={26} /></span>
            <div className="flex-1">
              <h2 className="font-display text-2xl font-extrabold text-paper tracking-tight mb-2">{t('brochureTitle')}</h2>
              <p className="text-dim leading-relaxed">{t('brochureDesc')}</p>
            </div>
            <a href={BROCHURE_URL} download className="btn-rust px-7 py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 shrink-0">
              <FileDown size={16} /><span>{t('brochureBtn')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="pb-28 pt-8 relative">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-[28px] max-w-5xl mx-auto px-8 py-14 md:px-14 text-center text-white" style={{ background: 'linear-gradient(135deg,#B83C08 0%,#E0581A 55%,#EE8A1F 100%)' }}>
            <div className="absolute -top-24 -right-16 w-[320px] h-[320px] rounded-full bg-white/15 blur-[70px]" />
            <div className="absolute -bottom-28 -left-10 w-[300px] h-[300px] rounded-full bg-sky/30 blur-[80px]" />
            <div className="relative z-10">
              <h2 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto mb-8">{c('title')}</h2>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-rust bg-white hover:-translate-y-0.5 transition shadow-lg">
                <Calendar size={16} /><span>{t('demoBtn')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
