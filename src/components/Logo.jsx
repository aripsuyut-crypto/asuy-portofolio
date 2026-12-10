import ImageFallback from './ImageFallback.jsx';
import { asset } from '../utils.js';

export default function Logo({ className = 'h-9 w-auto' }) {
  return (
    <ImageFallback
      src={asset('images/logo-asuy.png')}
      alt="ASUY logo"
      className={className}
      fallback={
        <span className="font-display text-xl font-bold tracking-widest text-accent">ASUY</span>
      }
    />
  );
}
