import ImageFallback from './ImageFallback.jsx';
import { asset } from '../utils.js';
import { useLang } from '../context.jsx';

export default function ProfilePhoto() {
  const { t } = useLang();
  const size = 'aspect-[4/5] w-64 sm:w-80 rounded-2xl';
  return (
    <ImageFallback
      src={asset('images/foto-profil.jpg')}
      alt={t('profile_photo')}
      className={`${size} border border-line object-cover`}
      fallback={
        <div
          className={`${size} flex flex-col items-center justify-center gap-2 border border-dashed border-line bg-surface p-6 text-center text-sm text-muted`}
        >
          <span>{t('profile_photo')}</span>
          <code className="text-xs">public/images/foto-profil.jpg</code>
        </div>
      }
    />
  );
}
