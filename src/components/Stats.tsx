'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

function useCount(target: number, run: boolean, duration: number) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setV(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration]);
  return v;
}

export default function Stats() {
  const t = useTranslations('Home');
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const time = useCount(90, seen, 1200);
  const resp = useCount(2, seen, 900);
  const aes = useCount(256, seen, 1600);
  const item = 'font-display text-2xl text-paper font-extrabold tracking-tight';
  const lbl = 'text-xs text-faint mt-1';

  return (
    <div ref={ref} className="grid grid-cols-4 gap-4 sm:gap-6 border-t border-line pt-6 max-w-lg">
      <div><div className={item}>{time}%</div><div className={lbl}>{t('statTime')}</div></div>
      <div><div className={item}>&lt;{resp}s</div><div className={lbl}>{t('statResponse')}</div></div>
      <div><div className={item}>24/7</div><div className={lbl}>{t('statUptime')}</div></div>
      <div><div className={item}>{aes}</div><div className={lbl}>{t('statAes')}</div></div>
    </div>
  );
}
