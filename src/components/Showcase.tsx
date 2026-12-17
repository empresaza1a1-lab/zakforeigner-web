'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const SHOTS = [
  { id: 'Duca', src: '/app-duca.webp', w: 1600, h: 810 },
  { id: 'Awb', src: '/app-awb.webp', w: 1600, h: 811 },
  { id: 'Origin', src: '/app-origen.webp', w: 1590, h: 967 },
] as const;

export default function Showcase() {
  const t = useTranslations('Home');
  const [active, setActive] = useState(0);
  const shot = SHOTS[active];

  return (
    <div className="max-w-5xl mx-auto">
      <div role="tablist" className="flex flex-wrap justify-center gap-3 mb-8">
        {SHOTS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`${i === active ? 'btn-rust text-white' : 'btn-ghost'} px-5 py-2.5 rounded-xl text-sm font-semibold`}
          >
            {t(`tab${s.id}` as 'tabDuca')}
          </button>
        ))}
      </div>

      <div
        className="rounded-2xl overflow-hidden border border-line bg-[#1c1c1e]"
        style={{ boxShadow: '0 30px 70px -30px rgba(27,34,48,0.55)' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={shot.src}
          src={shot.src}
          width={shot.w}
          height={shot.h}
          alt={t(`cap${shot.id}` as 'capDuca')}
          className="block w-full h-auto"
          loading="lazy"
        />
      </div>
      <p className="text-center text-dim text-sm mt-5">{t(`cap${shot.id}` as 'capDuca')}</p>
    </div>
  );
}
