'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Shield } from 'lucide-react';

const DOCS = [
  { type: 'BL', number: 'MSCU-BL-774102', hash: 'a91f7c…3c2e' },
  { type: 'AWB', number: '160-88214477', hash: 'd02b41…f9a1' },
  { type: 'CMR', number: 'CMR-2026-05531', hash: '4e6f9a…107d' },
];
const WAIT = [750, 750, 750, 750, 2800];

export default function HeroIntake() {
  const t = useTranslations('Home');
  const [doc, setDoc] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => {
      if (step === 4) {
        setStep(0);
        setDoc((n) => (n + 1) % DOCS.length);
      } else {
        setStep((s) => s + 1);
      }
    }, WAIT[step]);
    return () => clearTimeout(id);
  }, [step]);

  const d = DOCS[doc];
  const status = [t('validating'), t('encryptingStatus'), t('signingStatus'), t('lockingStatus'), t('valid')][step];
  const rows = [
    [t('docType'), d.type],
    [t('encryption'), step === 0 ? '—' : step === 1 ? t('encrypting') : 'AES-256 ✓'],
    [t('signature'), step < 2 ? '—' : step === 2 ? t('signing') : `${d.hash} ✓`],
    [t('recordLock'), step < 3 ? '—' : step === 3 ? t('locking') : t('locked')],
  ];

  return (
    <div className="manifest-card max-w-md mx-auto">
      <div className="manifest-head flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2 text-faint font-mono text-xs"><Shield size={14} /><span>{t('windowTitle')}</span></div>
        <span className="w-2 h-2 rounded-full bg-amber blink" />
      </div>
      <div className="p-7">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs text-faint font-mono">{t('codeLabel')}</div>
          <div className="font-mono text-[10px] px-2 py-1 rounded border border-line-strong text-amber">{d.type}</div>
        </div>
        <div className="container-code text-2xl md:text-3xl text-paper mb-6 min-h-[2.5em] flex flex-wrap gap-x-1 items-center">
          {[...d.number].map((ch, i) => (
            <span key={i} className="digit-box" style={{ fontSize: '.85em' }}>{ch === '-' ? '–' : ch}</span>
          ))}
          <span className="digit-box check" style={{ fontSize: '.7em', letterSpacing: 0 }}>{step >= 3 ? d.hash : '········'}</span>
        </div>
        <div className="status-pill px-3 py-1.5 rounded-full border border-line-strong text-dim inline-flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: step === 4 ? 'var(--color-amber)' : 'var(--color-faint)' }} />
          <span>{status}</span>
        </div>
        <div className="border-t border-line pt-5 space-y-3 font-mono text-xs text-dim">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4"><span>{k}</span><span className="text-paper text-right">{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}
