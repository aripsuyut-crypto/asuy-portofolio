import { useEffect, useState } from 'react';
import { useLang } from '../context.jsx';

export default function DigitalClock() {
  const { lang } = useLang();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const time = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const date = now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="text-left md:text-right">
      <p className="font-display text-lg font-bold tabular-nums">{time}</p>
      <p className="text-xs text-muted">{date}</p>
    </div>
  );
}
