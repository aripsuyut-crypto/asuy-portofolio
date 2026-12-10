import Reveal from '../components/Reveal.jsx';
import { useLang } from '../context.jsx';
import { skills } from '../data.js';

export default function Skills() {
  const { t } = useLang();

  return (
    <section id="skills" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <h2 className="section-title">{t('skills_title')}</h2>
        <p className="mt-3 text-muted">{t('skills_sub')}</p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.name} delay={(i % 3) * 0.05}>
              <div className="glow-hover flex items-center gap-4 rounded-xl border border-line bg-surface p-5">
                <div className="rounded-lg bg-accent/10 p-2.5 text-accent"><Icon size={22} /></div>
                <h3 className="font-display font-semibold">{skill.name}</h3>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
