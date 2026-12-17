'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { labels: string[]; children?: React.ReactNode };

// Cadena de trazabilidad como una ruta: el globo avanza con el scroll.
export default function TraceRoute({ labels, children }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const route = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setP(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const v = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.5)));
      route.current?.style.setProperty('--p', String(v));
      setP(v);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const last = labels.length - 1;

  return (
    <div ref={wrap}>
      <div ref={route} className="route" style={{ ['--p' as string]: p }}>
        <div className="route-track v" /><div className="route-fill v" />
        <div className="route-track h" /><div className="route-fill h" />
        <div className="route-balloon" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-icon.png" alt="" width={30} height={37} className="h-[37px] w-auto drop-shadow-md" draggable={false} />
        </div>
        <ol className="route-grid">
          {labels.map((l, i) => (
            <li key={i} className={`route-node ${p >= i / last - 0.001 ? 'lit' : ''}`}>
              <span className="route-dot" />
              <span className="route-label">{l}</span>
            </li>
          ))}
        </ol>
      </div>
      {children}
    </div>
  );
}
