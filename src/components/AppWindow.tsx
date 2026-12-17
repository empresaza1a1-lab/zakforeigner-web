import { useTranslations } from 'next-intl';
import { FileText, Boxes, Files, Receipt, Layers, GitBranch, Table, FileSignature } from 'lucide-react';
import { APP_SCREENSHOT } from '@/lib/site';

const ITEMS = [FileText, Boxes, Files, Receipt, Layers, GitBranch, Table, FileSignature] as const;
const ROW_WIDTHS = [['34%', '22%'], ['42%', '16%'], ['28%', '26%'], ['38%', '20%'], ['32%', '18%']];

// Ventana de macOS decorativa. No contiene datos reales ni inventados:
// solo la estructura de la app (barra lateral con los módulos y una tabla esquemática).
export default function AppWindow() {
  const t = useTranslations('Home');
  const d = useTranslations('Docs');

  return (
    <div className="app-window glass" aria-hidden="true">
      {!APP_SCREENSHOT && (
        <div className="app-titlebar">
          <span className="traffic" style={{ background: '#FF5F57' }} />
          <span className="traffic" style={{ background: '#FEBC2E' }} />
          <span className="traffic" style={{ background: '#28C840' }} />
          <span className="mx-auto font-display text-[.72rem] font-semibold text-dim pr-10">ZakForeigner</span>
        </div>
      )}

      {APP_SCREENSHOT ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={APP_SCREENSHOT} alt="" className="block w-full h-auto" />
      ) : (
        <div className="grid grid-cols-[9.5rem_1fr]">
          <div className="p-3 border-r border-line bg-white/35 space-y-0.5">
            {ITEMS.map((Icon, i) => (
              <div key={i} className={`app-side-item ${i === 0 ? 'active' : ''}`}>
                <Icon size={14} className="shrink-0" />
                <span>{t(`chain${i + 1}` as 'chain1')}</span>
              </div>
            ))}
          </div>

          <div className="p-5 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <span className="font-display text-sm font-bold text-paper">{t('chain1')}</span>
              <span className="skel strong" style={{ width: '4.5rem' }} />
            </div>

            <div className="rounded-xl bg-white/70 border border-line overflow-hidden">
              {ROW_WIDTHS.map(([a, b], i) => (
                <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i > 0 ? 'border-t border-line' : ''} ${i === 1 ? 'bg-rust/5' : ''}`}>
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: ['#17A673', '#E0581A', '#2B7BE4', '#17A673', '#F5B21B'][i] }} />
                  <span className="skel strong" style={{ width: a }} />
                  <span className="skel ml-auto" style={{ width: b }} />
                </div>
              ))}
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[.7rem] font-semibold text-dim">{d('m6t')}</span>
                <Table size={13} className="text-faint" />
              </div>
              <div className="h-2.5 rounded-full bg-black/[0.07] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: '64%', background: 'linear-gradient(90deg,#2B7BE4,#17A673,#F5B21B,#E0581A)' }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
