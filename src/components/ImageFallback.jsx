import { useState } from 'react';

// Menampilkan gambar. Jika file belum ada, tampilkan placeholder (fallback).
export default function ImageFallback({ src, alt, className = '', fallback }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className={className}>{fallback}</div>;
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />;
}
