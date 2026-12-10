import Reveal from '../components/Reveal.jsx';
import { useLang } from '../context.jsx';
import { profile, education, careers } from '../data.js';

export default function About() {
  const { t, tr } = useLang();

  return (
    <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <h2 className="section-title">{t('about_title')}</h2>
      </Reveal>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">{tr(profile.about)}</p>
          <h3 className="mt-10 font-display text-xl font-semibold">{t('career_goals')}</h3>
          <ul className="mt-4 flex flex-wrap gap-3">
            {careers.map((c) => (
              <li key={c} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm">{c}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glow-hover rounded-xl border border-line bg-surface p-6">
            <h3 className="font-display text-xl font-semibold">{t('education')}</h3>
            <dl className="mt-4 divide-y divide-line text-sm">
              {education.map((item) => (
                <div key={item.key} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">{t(item.key)}</dt>
                  <dd className="text-right font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
