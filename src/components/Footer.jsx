import { useLang } from '../context.jsx';
import { profile } from '../data.js';
import DigitalClock from './DigitalClock.jsx';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold text-accent">ASUY</p>
          <p className="mt-1 text-sm text-muted">{profile.name}</p>
          <p className="mt-1 text-xs text-muted">
            © {new Date().getFullYear()} {t('footer_rights')}
          </p>
        </div>
        <DigitalClock />
        <p className="text-xs text-muted">{t('built')}</p>
      </div>
    </footer>
  );
}
