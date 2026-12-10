import ImageFallback from './ImageFallback.jsx';
import { asset } from '../utils.js';
import { useLang } from '../context.jsx';

export default function Certificate() {
  const { t } = useLang();
  const size = 'aspect-[4/3] w-full rounded-lg';
  return (
    <ImageFallback
      src={asset('images/sertifikat-lkbb.jpg')}
      alt={t('cert_placeholder')}
      className={`${size} border border-line object-cover`}
      fallback={
        <div
          className={`${size} flex flex-col items-center justify-center gap-2 border border-dashed border-line bg-surface p-6 text-center text-sm text-muted`}
        >
          <span>{t('cert_placeholder')}</span>
          <code className="text-xs">public/images/sertifikat-lkbb.jpg</code>
        </div>
      }
    />
  );
}
