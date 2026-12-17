import { LOGO_ICON } from '@/lib/site';

// Wordmark fiel al logotipo: "Zak" naranja (negrita) + "foreigner" en grafito.
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      {LOGO_ICON ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={LOGO_ICON} alt="" width={26} height={32} className="h-9 w-auto" />
      ) : (
        <span className="text-rust">▮</span>
      )}
      <span className="font-display leading-none tracking-tight">
        <span className="block text-[1.35rem] font-extrabold text-rust">Zak</span>
        <span className="block text-[.95rem] font-semibold text-dim -mt-0.5">foreigner</span>
      </span>
    </span>
  );
}
