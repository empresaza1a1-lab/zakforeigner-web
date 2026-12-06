import { LOGO_ICON } from '@/lib/site';

export default function Logo() {
  return (
    <span className="font-mono text-lg tracking-tight text-paper flex items-center gap-2.5">
      {LOGO_ICON ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={LOGO_ICON} alt="" width={26} height={32} className="h-8 w-auto" />
      ) : (
        <span className="text-rust">▮</span>
      )}
      <span>
        ZAK<span className="text-dim">/</span>FOREIGNER
      </span>
    </span>
  );
}
