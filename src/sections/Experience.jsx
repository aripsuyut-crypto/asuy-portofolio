import Reveal from '../components/Reveal.jsx';
import Certificate from '../components/Certificate.jsx';
import { useLang } from '../context.jsx';
import { experiences, traits, achievement } from '../data.js';

export default function Experience() {
  const { t, tr } = useLang();

  return (
    <section id="experience" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <h2 className="section-title">{t('exp_title')}</h2>
      </Reveal>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <Reveal>
            <h3 className="font-display text-xl font-semibold">{t('exp_section')}</h3>
          </Reveal>
          {experiences.map((e) => (
            <Reveal key={e.title.en} delay={0.1}>
              <div className="glow-hover mt-4 rounded-xl border border-line bg-surface p-6">
                <h4 className="font-display text-lg font-semibold">{tr(e.title)}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{tr(e.desc)}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.15}>
            <h4 className="mt-8 font-display text-lg font-semibold">{t('traits')}</h4>
            <ul className="mt-4 flex flex-wrap gap-3">
              {traits.map((item) => (
                <li key={item.en} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm">{tr(item)}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="glow-hover rounded-xl border border-line bg-surface p-6">
            <h3 className="font-display text-xl font-semibold">{t('achievement')}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-muted">{t('competition')}</dt><dd className="font-medium">{achievement.competition}</dd></div>
              <div><dt className="text-muted">{t('award')}</dt><dd className="font-medium">{tr(achievement.award)}</dd></div>
              <div><dt className="text-muted">{t('year')}</dt><dd className="font-medium">{achievement.year}</dd></div>
            </dl>
            <div className="mt-6"><Certificate /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
