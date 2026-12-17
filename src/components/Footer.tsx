import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Logo from './Logo';

export default function Footer() {
  const t = useTranslations('Footer');
  const item = 'hover:text-rust transition';
  return (
    <footer className="py-14 border-t border-line relative z-10 bg-white/60 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="rainbow-line mb-12 max-w-[120px]" />
        <div className="grid md:grid-cols-4 gap-12 mb-10">
          <div>
            <div className="mb-4"><Logo /></div>
            <p className="text-faint text-sm leading-relaxed">{t('description')}</p>
          </div>
          <div>
            <h4 className="font-semibold text-paper mb-4 text-sm">{t('product')}</h4>
            <ul className="space-y-2 text-sm text-faint">
              <li><Link href="/#posicionamiento" className={item}>{t('features')}</Link></li>
              <li><Link href="/#tecnologia" className={item}>{t('technology')}</Link></li>
              <li><Link href="/#reportes" className={item}>{t('reports')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-paper mb-4 text-sm">{t('company')}</h4>
            <ul className="space-y-2 text-sm text-faint">
              <li><Link href="/about" className={item}>{t('about')}</Link></li>
              <li><Link href="/contact" className={item}>{t('contact')}</Link></li>
              <li><Link href="/support" className={item}>{t('support')}</Link></li>
              <li><Link href="/docs" className={item}>{t('docs')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-paper mb-4 text-sm">{t('legal')}</h4>
            <ul className="space-y-2 text-sm text-faint">
              <li><a href="#" className={item}>{t('privacy')}</a></li>
              <li><a href="#" className={item}>{t('terms')}</a></li>
              <li><a href="#" className={item}>{t('cookies')}</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line pt-6 flex flex-col md:flex-row justify-between text-xs text-faint font-mono gap-2">
          <span>{t('copyright')}</span>
          <span>{t('tagline')}</span>
        </div>
      </div>
    </footer>
  );
}
