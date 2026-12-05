import { LOGO_SRC } from '@/lib/site';

export default function Logo() {
  if (LOGO_SRC) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={LOGO_SRC} alt="ZakForeigner" className="h-7 w-auto" />;
  }
  return (
    <span className="font-mono text-lg tracking-tight text-paper flex items-center gap-2">
      <span className="text-rust">▮</span>ZAK<span className="text-dim">/</span>FOREIGNER
    </span>
  );
}
