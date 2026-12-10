import Reveal from '../components/Reveal.jsx';
import { useLang } from '../context.jsx';
import { contactLinks } from '../data.js';

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="scroll-mt-20 mx-auto max-w-3xl px-5 py-20">
      <Reveal>
        <h2 className="section-title">{t('contact_title')}</h2>
        <p className="mt-3 text-muted">{t('contact_sub')}</p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {contactLinks.map((item, i) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.key} delay={i * 0.05}>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="glow-hover flex items-center gap-4 rounded-xl border border-line bg-surface p-5"
              >
                <div className="rounded-lg bg-accent/10 p-2.5 text-accent"><Icon size={22} /></div>
                <div className="min-w-0">
                  <p className="text-xs text-muted">{t(item.key)}</p>
                  <p className="truncate font-medium">{item.value}</p>
                </div>
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
